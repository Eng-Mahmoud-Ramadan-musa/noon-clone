import { RestApiClient } from "../api/reset-Api/reset-client";
import { CreateOrderRequest, OrderFilterRequest, UpdateOrderStatusRequest } from "../types/order/request";
import { OrderResponse, OrdersResponse } from "../types/order/response";

class OrderService {
  private client = new RestApiClient();
  private baseEndpoint = "/orders";

  async createOrder(orderData: CreateOrderRequest): Promise<OrderResponse> {
    return this.client.post(this.baseEndpoint, orderData);
  }

  async getMyOrders(filters?: OrderFilterRequest): Promise<OrdersResponse> {
    return this.client.get(`${this.baseEndpoint}/my-orders`, filters);
  }

  async getOrderById(id: string): Promise<OrderResponse> {
    return this.client.get(`${this.baseEndpoint}/${id}`);
  }

  async updateOrderToPaid(id: string, paymentResult: any): Promise<OrderResponse> {
    return this.client.put(`${this.baseEndpoint}/${id}/pay`, { paymentResult });
  }

  async cancelOrder(id: string): Promise<OrderResponse> {
    return this.client.put(`${this.baseEndpoint}/${id}/cancel`, {});
  }

  // Admin/Seller endpoints
  async getAllOrders(filters?: OrderFilterRequest): Promise<OrdersResponse> {
    return this.client.get(this.baseEndpoint, filters);
  }

  async updateOrderStatus(id: string, data: UpdateOrderStatusRequest): Promise<OrderResponse> {
    return this.client.put(`${this.baseEndpoint}/${id}/status`, data);
  }

  async updateOrderToDelivered(id: string): Promise<OrderResponse> {
    return this.client.put(`${this.baseEndpoint}/${id}/deliver`, {});
  }
}

export const orderService = new OrderService();