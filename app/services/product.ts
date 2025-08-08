import { RestApiClient } from "../api/reset-Api/reset-client";
import { ProductFilterRequest, CreateProductRequest, UpdateProductRequest } from "../types/product/request";
import { ProductResponse, ProductsResponse } from "../types/product/response";

class ProductService {
  private client = new RestApiClient();
  private baseEndpoint = "/products";

  async getAllProducts(filters?: ProductFilterRequest): Promise<ProductsResponse> {
    return this.client.get(this.baseEndpoint, filters);
  }

  async getProductById(id: string): Promise<ProductResponse> {
    return this.client.get(`${this.baseEndpoint}/${id}`);
  }

  async getProductBySlug(slug: string): Promise<ProductResponse> {
    return this.client.get(`${this.baseEndpoint}/slug/${slug}`);
  }

  async getRelatedProducts(productId: string): Promise<ProductResponse[]> {
    return this.client.get(`${this.baseEndpoint}/${productId}/related`);
  }

  async createProduct(productData: CreateProductRequest): Promise<ProductResponse> {
    const formData = new FormData();
    
    // Append text fields
    formData.append("title", productData.title);
    formData.append("description", productData.description);
    formData.append("price", productData.price.toString());
    formData.append("stock", productData.stock.toString());
    formData.append("categoryId", productData.categoryId);
    
    if (productData.discount) {
      formData.append("discount", productData.discount.toString());
    }
    
    if (productData.discountType) {
      formData.append("discountType", productData.discountType);
    }
    
    // Append images
    productData.images.forEach((image, index) => {
      formData.append(`images`, image);
    });
    
    return this.client.post(this.baseEndpoint, formData);
  }

  async updateProduct(id: string, productData: UpdateProductRequest): Promise<ProductResponse> {
    const formData = new FormData();
    
    // Append text fields if they exist
    if (productData.title) formData.append("title", productData.title);
    if (productData.description) formData.append("description", productData.description);
    if (productData.price) formData.append("price", productData.price.toString());
    if (productData.stock) formData.append("stock", productData.stock.toString());
    if (productData.categoryId) formData.append("categoryId", productData.categoryId);
    if (productData.discount) formData.append("discount", productData.discount.toString());
    if (productData.discountType) formData.append("discountType", productData.discountType);
    
    // Append new images
    if (productData.images) {
      productData.images.forEach((image) => {
        formData.append(`images`, image);
      });
    }
    
    // Append images to delete
    if (productData.imagesToDelete) {
      productData.imagesToDelete.forEach((imageId) => {
        formData.append("imagesToDelete", imageId);
      });
    }
    
    return this.client.put(`${this.baseEndpoint}/${id}`, formData);
  }

  async deleteProduct(id: string): Promise<{ message: string }> {
    return this.client.delete(`${this.baseEndpoint}/${id}`);
  }

  async rateProduct(id: string, rating: number, review?: string): Promise<ProductResponse> {
    return this.client.post(`${this.baseEndpoint}/${id}/rate`, { rating, review });
  }
}

export const productService = new ProductService();