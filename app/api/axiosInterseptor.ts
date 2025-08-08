import axios, { AxiosError, AxiosRequestConfig, InternalAxiosRequestConfig } from "axios";

let isRefreshing = false;
let failedQueue: ((token: string) => void)[] = [];

const processQueue = (token: string) => {
  failedQueue.forEach((cb) => cb(token));
  failedQueue = [];
};

export const setupAxiosInterceptors = () => {
axios.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers["Authorization"] = `${process.env.NEXT_PUBLIC_BEARER_KEY} ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


  axios.interceptors.response.use(
    (res) => res,
    async (error: AxiosError) => {
      const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        if (isRefreshing) {
          return new Promise((resolve) => {
            failedQueue.push((token: string) => {
              if (originalRequest.headers) {
                originalRequest.headers["Authorization"] = `${process.env.NEXT_PUBLIC_BEARER_KEY} ${token}`;
              }
              resolve(axios(originalRequest));
            });
          });
        }

        isRefreshing = true;

        try {
          const refreshToken = localStorage.getItem("refreshToken");
          const response = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/auth/refresh-token`, { refreshToken });

          const newAccessToken = response.data.accessToken;

          // ✅ حفظ التوكن الجديد
          localStorage.setItem("accessToken", newAccessToken);

          processQueue(newAccessToken);
          isRefreshing = false;

          if (originalRequest.headers) {
            originalRequest.headers["Authorization"] = `${process.env.NEXT_PUBLIC_BEARER_KEY} ${newAccessToken}`;
          }

          return axios(originalRequest);
        } catch (refreshError) {
          isRefreshing = false;
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");

          window.location.href = "/signin"; // أو redirect to login page
          return Promise.reject(refreshError);
        }
      }

      return Promise.reject(error);
    }
  );
};
