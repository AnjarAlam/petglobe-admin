"use client";

import { create } from "zustand";
import axios from "axios";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api/orders";

// 🔹 Types
export interface OrderItem {
  productId: string;
  vendorId: number;
  name: string;
  image?: string;
  qty: number;
  price: number;
}

export interface ShippingInfo {
  fullName: string;
  email?: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface Order {
  email: any;
  customerName: any;
  orderNumber: any;
  _id: string;
  userId?: string;
  items: OrderItem[];
  vendorName: string;
  subtotal: number;
  shipping: number;
  totalAmount: number;
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled";
  shippingInfo: ShippingInfo;
  createdAt: string;
  updatedAt: string;
}

interface OrderState {
  orders: Order[];
  currentOrder: Order | null;
  loading: boolean;
  error: string | null;

  fetchOrders: () => Promise<void>;
  fetchOrderById: (orderId: string) => Promise<void>;
  createOrder: (
    items: OrderItem[],
    shippingInfo: ShippingInfo
  ) => Promise<void>;
  fetchVendorOrders: (vendorId: string) => Promise<void>;
}

const getToken = (): string | null => {
  const user = localStorage.getItem("user");
  if (!user) return null;
  try {
    return JSON.parse(user).refreshToken || null;
  } catch {
    return null;
  }
};

export const useOrderStore = create<OrderState>((set) => ({
  orders: [],
  currentOrder: null,
  loading: false,
  error: null,

  fetchOrders: async () => {
    set({ loading: true, error: null });
    try {
      const token = getToken();
      const { data } = await axios.get<Order[]>(`${API_BASE_URL}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ orders: Array.isArray(data) ? data : data.orders || [] });
    } catch (err: any) {
      set({ error: err.response?.data?.error || "Failed to fetch orders" });
    } finally {
      set({ loading: false });
    }
  },

  fetchOrderById: async (orderId) => {
    set({ loading: true, error: null });
    try {
      const token = getToken();
      const { data } = await axios.get<Order>(
        `${API_BASE_URL}/orders/${orderId}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      set({ currentOrder: data });
    } catch (err: any) {
      set({ error: err.response?.data?.error || "Failed to fetch order" });
    } finally {
      set({ loading: false });
    }
  },

  createOrder: async (items, shippingInfo) => {
    set({ loading: true, error: null });
    try {
      const token = getToken();

      const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
      const shipping = subtotal > 50 ? 0 : 4.99;
      const totalAmount = subtotal + shipping;

      const { data } = await axios.post<Order>(
        `${API_BASE_URL}/orders`,
        {
          items,
          subtotal,
          shipping,
          totalAmount,
          status: "pending",
          shippingInfo: { ...shippingInfo },
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      set((state) => ({
        orders: [...state.orders, data],
        currentOrder: data,
      }));
    } catch (err: any) {
      set({ error: err.response?.data?.error || "Failed to create order" });
    } finally {
      set({ loading: false });
    }
  },

  fetchVendorOrders: async (vendorId: string) => {
    set({ loading: true, error: null });
    try {
      const token = getToken();

      if (!vendorId) {
        throw new Error("Vendor ID not found. Please log in.");
      }

      const { data } = await axios.get(
        `${API_BASE_URL}/vendor/${vendorId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
          timeout: 10000,
        }
      );

      if (!data.success) {
        throw new Error("API returned unsuccessful response");
      }

      set({
        orders: data.orders || [],
        loading: false,
      });
    } catch (err: any) {
      const errorMessage =
        err?.response?.data?.message ||
        err.message ||
        "Failed to fetch vendor orders";

      console.error("Fetch Vendor Orders Error:", err);
      set({ error: errorMessage, loading: false });
    }
  },
}));
