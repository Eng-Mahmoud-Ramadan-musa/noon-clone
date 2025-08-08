import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { orderService } from "../../services/order";
import { OrderResponse, OrdersResponse } from "../../types/order/response";
import { CreateOrderRequest, OrderFilterRequest } from "../../types/order/request";

interface OrderState {
  orders: OrderResponse[];
  currentOrder: OrderResponse | null;
  totalOrders: number;
  totalPages: number;
  currentPage: number;
  loading: boolean;
  success: boolean;
  error: string | null;
}

const initialState: OrderState = {
  orders: [],
  currentOrder: null,
  totalOrders: 0,
  totalPages: 0,
  currentPage: 1,
  loading: false,
  success: false,
  error: null,
};

export const createOrder = createAsyncThunk(
  "order/createOrder",
  async (orderData: CreateOrderRequest, { rejectWithValue }) => {
    try {
      const response = await orderService.createOrder(orderData);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to create order");
    }
  }
);

export const getMyOrders = createAsyncThunk(
  "order/getMyOrders",
  async (filters: OrderFilterRequest = {}, { rejectWithValue }) => {
    try {
      const response = await orderService.getMyOrders(filters);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch orders");
    }
  }
);

export const getOrderById = createAsyncThunk(
  "order/getOrderById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await orderService.getOrderById(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to fetch order");
    }
  }
);

export const payOrder = createAsyncThunk(
  "order/payOrder",
  async ({ id, paymentResult }: { id: string; paymentResult: any }, { rejectWithValue }) => {
    try {
      const response = await orderService.updateOrderToPaid(id, paymentResult);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to update payment");
    }
  }
);

export const cancelOrder = createAsyncThunk(
  "order/cancelOrder",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await orderService.cancelOrder(id);
      return response;
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to cancel order");
    }
  }
);

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
    resetOrderSuccess: (state) => {
      state.success = false;
    },
    clearOrderError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create Order
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(createOrder.fulfilled, (state, action: PayloadAction<OrderResponse>) => {
        state.loading = false;
        state.success = true;
        state.currentOrder = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.success = false;
        state.error = action.payload as string;
      })
      
      // Get My Orders
      .addCase(getMyOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getMyOrders.fulfilled, (state, action: PayloadAction<OrdersResponse>) => {
        state.loading = false;
        state.orders = action.payload.orders;
        state.totalOrders = action.payload.totalOrders;
        state.totalPages = action.payload.totalPages;
        state.currentPage = action.payload.currentPage;
      })
      .addCase(getMyOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Get Order By ID
      .addCase(getOrderById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getOrderById.fulfilled, (state, action: PayloadAction<OrderResponse>) => {
        state.loading = false;
        state.currentOrder = action.payload;
      })
      .addCase(getOrderById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Pay Order
      .addCase(payOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(payOrder.fulfilled, (state, action: PayloadAction<OrderResponse>) => {
        state.loading = false;
        state.success = true;
        state.currentOrder = action.payload;
      })
      .addCase(payOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      
      // Cancel Order
      .addCase(cancelOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(cancelOrder.fulfilled, (state, action: PayloadAction<OrderResponse>) => {
        state.loading = false;
        state.success = true;
        state.currentOrder = action.payload;
        state.orders = state.orders.map(order => 
          order._id === action.payload._id ? action.payload : order
        );
      })
      .addCase(cancelOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearCurrentOrder, resetOrderSuccess, clearOrderError } = orderSlice.actions;
export default orderSlice.reducer;