// stores/customer-store.ts
import { create } from "zustand";
import axios from "axios";

// 🔹 Types
export interface Customer {
  createdAt: string | number | Date;
  _id?: string; 
  fullName: string;
  username?: string;
  email: string;
  phone?: string;
  gender?: string;
  password?: string;
  isVerified?: boolean;
}

interface CustomerState {
  customers: Customer[];
  currentCustomer: Customer | null;
  accessToken: string | null;
  refreshToken: string | null;
  loading: boolean;
  error: string | null;

  // Auth actions
  signup: (data: Customer) => Promise<void>;
  verifyOtp: (email: string, otp: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;

  // CRUD actions
  getAllCustomers: () => Promise<void>;
  getCustomer: (id: string) => Promise<Customer | void>;
  updateCustomer: (id: string, data: Partial<Customer>) => Promise<void>;
  deleteCustomer: (id: string) => Promise<void>;

  // Password reset
  forgotPassword: (email: string) => Promise<void>;
  verifyForgotOtp: (email: string, otp: string) => Promise<void>;
  resetPassword: (email: string, newPassword: string, confirmPassword: string) => Promise<void>;
}

// 🔹 API base URL
const API_BASE_URL = "http://localhost:5000/api/customers";

// 🔹 Zustand store
export const useCustomerStore = create<CustomerState>((set, get) => ({
  customers: [],
  currentCustomer: null,
  accessToken: null,
  refreshToken: null,
  loading: false,
  error: null,

  // Signup
  signup: async (data) => {
    set({ loading: true, error: null });
    try {
      await axios.post(`${API_BASE_URL}/signup`, data);
      set({ loading: false });
    } catch (err: any) {
      set({ loading: false, error: err.response?.data?.message || err.message });
    }
  },

  verifyOtp: async (email, otp) => {
    set({ loading: true, error: null });
    try {
      await axios.post(`${API_BASE_URL}/verify-otp`, { email, otp });
      set({ loading: false });
    } catch (err: any) {
      set({ loading: false, error: err.response?.data?.message || err.message });
    }
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const { data } = await axios.post(`${API_BASE_URL}/login`, { email, password });
      set({
        currentCustomer: data.customer,
        accessToken: data.accessToken,
        refreshToken: data.refreshToken,
        loading: false,
      });
      // Save token in localStorage
      localStorage.setItem("accessToken", data.accessToken);
      localStorage.setItem("refreshToken", data.refreshToken);
    } catch (err: any) {
      set({ loading: false, error: err.response?.data?.message || err.message });
    }
  },

  logout: () => {
    set({ currentCustomer: null, accessToken: null, refreshToken: null });
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
  },

  // Get all customers (protected)
  getAllCustomers: async () => {
    set({ loading: true, error: null });
    try {
      const token = get().accessToken || localStorage.getItem("accessToken");
      const { data } = await axios.get(API_BASE_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ customers: data, loading: false });
    } catch (err: any) {
      set({ loading: false, error: err.response?.data?.message || err.message });
    }
  },

  getCustomer: async (id) => {
    set({ loading: true, error: null });
    try {
      const token = get().accessToken || localStorage.getItem("accessToken");
      const { data } = await axios.get(`${API_BASE_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ loading: false });
      return data;
    } catch (err: any) {
      set({ loading: false, error: err.response?.data?.message || err.message });
    }
  },

  updateCustomer: async (id, data) => {
    set({ loading: true, error: null });
    try {
      const token = get().accessToken || localStorage.getItem("accessToken");
      await axios.put(`${API_BASE_URL}/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ loading: false });
      // Optionally refresh customers list
      get().getAllCustomers();
    } catch (err: any) {
      set({ loading: false, error: err.response?.data?.message || err.message });
    }
  },

  deleteCustomer: async (id) => {
    set({ loading: true, error: null });
    try {
      const token = get().accessToken || localStorage.getItem("accessToken");
      await axios.delete(`${API_BASE_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ loading: false });
      // Refresh customers list
      set({ customers: get().customers.filter(c => c._id !== id) });
    } catch (err: any) {
      set({ loading: false, error: err.response?.data?.message || err.message });
    }
  },

  // Forgot / Reset password
  forgotPassword: async (email) => {
    set({ loading: true, error: null });
    try {
      await axios.post(`${API_BASE_URL}/forgot-password`, { email });
      set({ loading: false });
    } catch (err: any) {
      set({ loading: false, error: err.response?.data?.message || err.message });
    }
  },

  verifyForgotOtp: async (email, otp) => {
    set({ loading: true, error: null });
    try {
      await axios.post(`${API_BASE_URL}/verify-forgot-otp`, { email, otp });
      set({ loading: false });
    } catch (err: any) {
      set({ loading: false, error: err.response?.data?.message || err.message });
    }
  },

  resetPassword: async (email, newPassword, confirmPassword) => {
    set({ loading: true, error: null });
    try {
      await axios.post(`${API_BASE_URL}/reset-password`, { email, newPassword, confirmPassword });
      set({ loading: false });
    } catch (err: any) {
      set({ loading: false, error: err.response?.data?.message || err.message });
    }
  },
}));
