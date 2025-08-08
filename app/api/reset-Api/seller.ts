import { RestApiClient } from "./reset-client";

class SellerApi {
  private client = new RestApiClient();
  private baseEndpoint = process.env.BASE_URL;

    async getProducts() {
        return this.client.get(`${this.baseEndpoint}/seller/products`);
    }

    async addProduct(product: {
        name: string;
        description: string;
        price: number;
        stock: number;
        categoryId: string;
    }) {
        return this.client.post(`${this.baseEndpoint}/seller/products`, product);
    }

    async updateProduct(productId: string, product: {
        name?: string;
        description?: string;
        price?: number;
        stock?: number;
        categoryId?: string;
    }) {
        return this.client.put(`${this.baseEndpoint}/seller/products/${productId}`, product);
    }
    
    async deleteProduct(productId: string) {
        return this.client.delete(`${this.baseEndpoint}/seller/products/${productId}`);
    }
}

export const sellerApi = new SellerApi();