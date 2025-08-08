import { ShippingAddress } from './response';

export interface CreateOrderRequest {
  items: {
    productId: string;
    quantity: number;
  }[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
}

export interface UpdateOrderStatusRequest {
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
}

export interface OrderFilterRequest {
  status?: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  isPaid?: boolean;
  isDelivered?: boolean;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
}