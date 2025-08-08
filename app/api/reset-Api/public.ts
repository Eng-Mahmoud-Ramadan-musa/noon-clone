import { RestApiClient } from "./reset-client";

class PublicApi {
  private client = new RestApiClient();
  private baseEndpoint = process.env.NEXT_PUBLIC_BASE_URL;

  async getProducts() {
    return this.client.get(`${this.baseEndpoint}/public/products`);
  }

  async getProductDetail(productId: string) {
    return this.client.get(`${this.baseEndpoint}/public/products/${productId}`);
  }

  async getCategories() {
    return this.client.get(`${this.baseEndpoint}/public/categories`);
  }

  async getCategoryDetail(categoryId: string) {
    return this.client.get(`${this.baseEndpoint}/public/categories/${categoryId}`);
  }

  async getCategoryProducts() {
    return this.client.get(`${this.baseEndpoint}/public/all-data`);
  }

  async getUsers() {
    return this.client.get(`${this.baseEndpoint}/public/users`);
  }
}

export const publicApi = new PublicApi();
