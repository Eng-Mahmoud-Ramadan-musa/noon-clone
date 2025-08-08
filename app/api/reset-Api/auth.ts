import { RestApiClient } from "./reset-client";

class AuthApi {
  private client = new RestApiClient();
  private baseEndpoint = process.env.BASE_URL;

  async login(email: string, password: string) {
    return this.client.post(`${this.baseEndpoint}/auth/signin`, { email, password });
  }

  async register(userData: {
    userName: string;
    email: string;
    password: string;
    phone?: string;
  }) {
    return this.client.post(`${this.baseEndpoint}/auth/signup`, userData);
  }

  async resetPassword(token: string, newPassword: string) {
    return this.client.post(`${this.baseEndpoint}/auth/reset-password/${token}`, {
      newPassword,
    });
  }
  
  async logout() {
    return this.client.post(`${this.baseEndpoint}/logout`);
  }
}

export const authApi = new AuthApi();