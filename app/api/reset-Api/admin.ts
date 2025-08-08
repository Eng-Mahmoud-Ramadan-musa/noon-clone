import { RestApiClient } from "./reset-client";

class AdminApi {
  private client = new RestApiClient();
  private baseEndpoint = process.env.NEXT_PUBLIC_BASE_URL;

    async addCategory (categoryName: string) {
        return this.client.post(`${this.baseEndpoint}/admin/categories`, { categoryName });
    }

    async updateCategory (categoryId: string, categoryName: string) {
        return this.client.put(`${this.baseEndpoint}/admin/categories/${categoryId}`, { categoryName });
    }
}

export const adminApi = new AdminApi();
