export interface OrderItem {
  product: {
    _id: string;
    title: string;
    price: number;
    finalPrice: number;
    image: string;
  };
  quantity: number;
  price: number;
  totalPrice: number;
}

export interface ShippingAddress {
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface OrderResponse {
  _id: string;
  user: {
    _id: string;
    userName: string;
    email: string;
  };
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  paymentResult?: {
    id: string;
    status: string;
    update_time: string;
    email_address: string;
  };
  itemsPrice: number;
  shippingPrice: number;
  taxPrice: number;
  totalPrice: number;
  isPaid: boolean;
  paidAt?: Date;
  isDelivered: boolean;
  deliveredAt?: Date;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: Date;
  updatedAt: Date;
}

export interface OrdersResponse {
  orders: OrderResponse[];
  totalOrders: number;
  totalPages: number;
  currentPage: number;
}