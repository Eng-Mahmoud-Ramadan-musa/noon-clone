import axios, { AxiosInstance } from "axios";

export class RestApiClient {
  private client: AxiosInstance;

  constructor(baseUrl?: string) {
    this.client = axios.create({
      baseURL: baseUrl || process.env.NEXT_PUBLIC_BASE_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  async get<T = any>(endpoint: string, params?: Record<string, any>): Promise<T> {
    try {
      const response = await this.client.get(endpoint, { params });
      return response.data;
    } catch (error: any) {
      console.error(`❌ Error fetching ${endpoint}:`, error.response?.data || error.message);
      throw error;
    }
  }

  async post<T = any>(endpoint: string, data?: any): Promise<T> {
    try {
      const response = await this.client.post(endpoint, data);
      return response.data;
    } catch (error: any) {
      console.error(`❌ Error posting to ${endpoint}:`, error.response?.data || error.message);
      throw error;
    }
  }

  async put<T = any>(endpoint: string, data?: any): Promise<T> {
    try {
      const response = await this.client.put(endpoint, data);
      return response.data;
    } catch (error: any) {
      console.error(`❌ Error updating ${endpoint}:`, error.response?.data || error.message);
      throw error;
    }
  }

  async delete<T = any>(endpoint: string): Promise<T> {
    try {
      const response = await this.client.delete(endpoint);
      return response.data;
    } catch (error: any) {
      console.error(`❌ Error deleting ${endpoint}:`, error.response?.data || error.message);
      throw error;
    }
  }

  get instance() {
    return this.client;
  }
}