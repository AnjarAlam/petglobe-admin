import { create } from "zustand";
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/products"; // adjust if needed

// 🔹 Types
export interface VariantOption {
  name: string;
  values: string[];
}

export interface VariantMatrix {
  options: Record<string, string>; // { Size: "Small", Color: "Red" }
  price: number;
  originalPrice: number;
  stock: number;
}

export interface Product {
  _id: string;
  vendorId: { _id: string; name: string; email: string };
  name: string;
  brand: string;
  category: string;
  species: "Dog" | "Cat" | "Both";
  rating: number;
  image: string;
  description?: string;
  isGrainFree: boolean;
  additionalInfo?: string;
  variantOptions: VariantOption[];
  variantMatrix: VariantMatrix[];
  createdAt: string;
  updatedAt: string;
}

interface ProductState {
  products: Product[];
  product: Product | null;
  loading: boolean;
  error: string | null;

  // Actions
  fetchProducts: (vendorId?: string) => Promise<void>;
  fetchProductById: (id: string) => Promise<void>;
  fetchVendorProducts: (vendorId: string) => Promise<void>;
  createProduct: (data: FormData, token: string) => Promise<void>;
  updateProduct: (id: string, data: FormData, token: string) => Promise<void>;
  deleteProduct: (id: string, token: string) => Promise<void>;
  updateVariantMatrix: (
    id: string,
    variantMatrix: VariantMatrix[],
    token: string
  ) => Promise<void>;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  product: null,
  loading: false,
  error: null,

  // ✅ Fetch all products (optionally filter by vendorId)
  fetchProducts: async (vendorId?: string) => {
    try {
      set({ loading: true, error: null });
      const res = await axios.get(API_BASE_URL, {
        params: vendorId ? { vendorId } : {},
      });
      set({ products: res.data, loading: false });
    } catch (err: any) {
      set({ error: err.response?.data?.error || "Failed to fetch products", loading: false });
    }
  },

  // ✅ Fetch single product
  fetchProductById: async (id: string) => {
    try {
      set({ loading: true, error: null });
      const res = await axios.get(`${API_BASE_URL}/${id}`);
      set({ product: res.data, loading: false });
    } catch (err: any) {
      set({ error: err.response?.data?.error || "Failed to fetch product", loading: false });
    }
  },

  // ✅ Fetch vendor-specific products
  fetchVendorProducts: async (vendorId: string) => {
    try {
      set({ loading: true, error: null });
      const res = await axios.get(`${API_BASE_URL}/vendor/${vendorId}`);
      set({ products: res.data, loading: false });
    } catch (err: any) {
      set({ error: err.response?.data?.error || "Failed to fetch vendor products", loading: false });
    }
  },

  // ✅ Create product
  createProduct: async (data: FormData, token: string) => {
    try {
      set({ loading: true, error: null });
      const res = await axios.post(API_BASE_URL, data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });
      set({ products: [...get().products, res.data], loading: false });
    } catch (err: any) {
      set({ error: err.response?.data?.error || "Failed to create product", loading: false });
    }
  },

  // ✅ Update product
  updateProduct: async (id: string, data: FormData, token: string) => {
    try {
      set({ loading: true, error: null });
      const res = await axios.patch(`${API_BASE_URL}/${id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      set({
        products: get().products.map((p) => (p._id === id ? res.data : p)),
        product: res.data,
        loading: false,
      });
    } catch (err: any) {
      set({ error: err.response?.data?.error || "Failed to update product", loading: false });
    }
  },

  // ✅ Delete product
  deleteProduct: async (id: string, token: string) => {
    try {
      set({ loading: true, error: null });
      await axios.delete(`${API_BASE_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ products: get().products.filter((p) => p._id !== id), loading: false });
    } catch (err: any) {
      set({ error: err.response?.data?.error || "Failed to delete product", loading: false });
    }
  },

  // ✅ Update variant matrix manually
  updateVariantMatrix: async (id: string, variantMatrix: VariantMatrix[], token: string) => {
    try {
      set({ loading: true, error: null });
      const res = await axios.patch(
        `${API_BASE_URL}/${id}/variants`,
        { variantMatrix },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      set({
        products: get().products.map((p) => (p._id === id ? res.data : p)),
        product: res.data,
        loading: false,
      });
    } catch (err: any) {
      set({ error: err.response?.data?.error || "Failed to update variants", loading: false });
    }
  },
}));
