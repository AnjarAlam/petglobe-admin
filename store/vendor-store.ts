
import { create } from "zustand";
import { persist } from "zustand/middleware";
import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api/vendors"; 

// 🔹 Types
export interface BankDetails {
  accountName?: string;
  accountNumber?: string;
  bankName?: string;
  routingNumber?: string;
}

export interface Documents {
  businessLicense?: string;
  taxCertificate?: string;
  identityProof?: string;
}

export interface Vendor {
  vendor: Vendor | PromiseLike<Vendor | null> | null;
  _id?: string;
  vendorName: string;
  businessName: string;
  email: string;
  password?: string;
  phone?: string;
  address?: string;
  taxId?: string;
  businessType?: string;
  status?: "pending" | "approved" | "rejected" | "suspended";
  commission: number; // ✅ make commission required (backend expects it)
  bankDetails?: BankDetails;
  documents?: Documents;
  rating?: number;
  totalSales?: number;
  joinedAt?: string;
  lastActive?: string;
  isVerified?: boolean;
}

interface VendorState {
  vendors: Vendor[];
  loading: boolean;
  error: string | null;
  vendorUser: Vendor | null;
  vendorAccessToken: string | null;

  // Auth
  signupVendor: (vendor: Vendor) => Promise<Vendor | null>;
  loginVendor: (email: string, password: string) => Promise<Vendor | null>;
  logoutVendor: () => void;

  // CRUD
  fetchVendors: () => Promise<void>;
  fetchVendorById: (id: string) => Promise<Vendor | null>;
  addVendor: (vendor: Vendor) => Promise<Vendor | null>;
  updateVendor: (id: string, vendor: Partial<Vendor>) => Promise<Vendor | null>;
  deleteVendor: (id: string) => Promise<boolean>;

  // OTP Signup
  sendOtp: (vendor: Vendor) => Promise<boolean>;
  verifyOtp: (email: string, otp: string) => Promise<Vendor | null>;
}

// 🔹 Helper: vendor info from localStorage
function getVendorInfo() {
  if (typeof window === "undefined") {
    return { token: null, vendorUser: null }; 
  }

  const token = localStorage.getItem("vendorAccessToken");
  const vendorUser = localStorage.getItem("vendorUser")
    ? JSON.parse(localStorage.getItem("vendorUser")!)
    : null;

  return { token, vendorUser };
}


function getVendorHeaders() {
  const { vendorUser, token } = getVendorInfo();
  if (!vendorUser) throw new Error("Vendor not logged in");

  const headers: Record<string, string> = {
    "x-vendor-id": vendorUser._id || vendorUser.vendorId,
    "Content-Type": "application/json",
  };

  if (token) headers["Authorization"] = `Bearer ${token}`;

  return headers;
}

// 🔹 Zustand Store
export const useVendorStore = create<VendorState>()(
  persist(
    (set, get) => ({
      vendors: [],
      loading: false,
      error: null,
      vendorUser: getVendorInfo().vendorUser,
      vendorAccessToken: getVendorInfo().token,

      // ✅ Signup
      signupVendor: async (vendor: Vendor) => {
        set({ loading: true, error: null });
        try {
          const res = await axios.post<Vendor>(`${API_BASE_URL}/signup`, vendor);
          set({ loading: false });
          return res.data.vendor;
        } catch (err: any) {
          set({ error: err.response?.data?.message || err.message, loading: false });
          return null;
        }
      },

      // ✅ Login
      loginVendor: async (email: string, password: string) => {
        set({ loading: true, error: null });
        try {
          const res = await axios.post(`${API_BASE_URL}/login`, { email, password });
          const { vendor, accessToken } = res.data;
          localStorage.setItem("vendorAccessToken", accessToken);
          localStorage.setItem("vendorUser", JSON.stringify(vendor));
          set({ vendorUser: vendor, vendorAccessToken: accessToken, loading: false });
          return vendor;
        } catch (err: any) {
          set({ error: err.response?.data?.message || err.message, loading: false });
          return null;
        }
      },

      // ✅ Logout
      logoutVendor: () => {
        localStorage.removeItem("vendorAccessToken");
        localStorage.removeItem("vendorUser");
        set({ vendorUser: null, vendorAccessToken: null });
      },

      // ✅ Fetch all vendors
      fetchVendors: async () => {
        set({ loading: true, error: null });
        try {
          const res = await axios.get<Vendor[]>(API_BASE_URL);
          set({ vendors: res.data, loading: false });
        } catch (err: any) {
          set({ error: err.response?.data?.message || err.message, loading: false });
        }
      },

      // ✅ Fetch single vendor
      fetchVendorById: async (id: string) => {
        set({ loading: true, error: null });
        try {
          const res = await axios.get<Vendor>(`${API_BASE_URL}/${id}`);
          set({ loading: false });
          return res.data;
        } catch (err: any) {
          set({ error: err.response?.data?.message || err.message, loading: false });
          return null;
        }
      },

      // ✅ Add vendor (with commission)
      addVendor: async (vendor: Vendor) => {
        set({ loading: true, error: null });
        try {
          const headers = getVendorHeaders();
          const res = await axios.post<Vendor>(API_BASE_URL, vendor, { headers });
          set({ vendors: [...get().vendors, res.data], loading: false });
          return res.data;
        } catch (err: any) {
          set({ error: err.response?.data?.message || err.message, loading: false });
          return null;
        }
      },

      // ✅ Update vendor (can update commission too)
      updateVendor: async (id: string, vendor: Partial<Vendor>) => {
        set({ loading: true, error: null });
        try {
          const res = await axios.put<Vendor>(`${API_BASE_URL}/${id}`, vendor);
          set({
            vendors: get().vendors.map((v) => (v._id === id ? res.data : v)),
            loading: false,
          });
          return res.data;
        } catch (err: any) {
          set({ error: err.response?.data?.message || err.message, loading: false });
          return null;
        }
      },

    updateVendorStatus: async (vendorId: string, status: "pending" | "approved" | "rejected" | "suspended") => {
  set({ loading: true, error: null });
  try {
    const headers = { "Content-Type": "application/json" }; // no token needed
    const res = await axios.patch(`${API_BASE_URL}/status/${vendorId}`, { status }, { headers });

    set({
      vendors: get().vendors.map((v) =>
        v._id === vendorId ? { ...v, status: res.data.status } : v
      ),
      loading: false,
    });

    return res.data;
  } catch (err: any) {
    set({ error: err.response?.data?.message || err.message, loading: false });
    return null;
  }
},


      // ✅ Delete vendor
        deleteVendor: async (id: string) => {
  try {
    const res = await axios.delete(`${API_BASE_URL}/${id}`);
    set((state) => ({
      vendors: state.vendors.filter((vendor) => vendor._id !== id),
    }));

    return true; // ✅ return true on success
  } catch (error: any) {
    console.error("Error deleting vendor:", error.response?.data || error.message);
    alert("Failed to delete vendor. See console for details.");
    return false;
  }
},

      // ✅ Send OTP
      sendOtp: async (vendor: Vendor) => {
        set({ loading: true, error: null });
        try {
          await axios.post(`${API_BASE_URL}/signup/send-otp`, vendor);
          set({ loading: false });
          return true;
        } catch (err: any) {
          set({ error: err.response?.data?.message || err.message, loading: false });
          return false;
        }
      },
      calculateVendorRevenue: () => {
      const orders = useVendorOrderStore.getState().vendorOrders;

      const revenue = orders.reduce((total, order) => {
        const orderValue = order.items.reduce((sum, item) => {
          return sum + item.qty * item.price;
        }, 0);
        return total + orderValue;
      }, 0);

      useVendorOrderStore.setState({ vendorRevenue: revenue });
    },


      // ✅ Verify OTP
      verifyOtp: async (email: string, otp: string) => {
        set({ loading: true, error: null });
        try {
          const res = await axios.post(`${API_BASE_URL}/signup/verify-otp`, { email, otp });
          const { vendor, accessToken } = res.data;
          localStorage.setItem("vendorAccessToken", accessToken);
          localStorage.setItem("vendorUser", JSON.stringify(vendor));
          set({ vendorUser: vendor, vendorAccessToken: accessToken, loading: false });
          return vendor;
        } catch (err: any) {
          set({ error: err.response?.data?.message || err.message, loading: false });
          return null;
        }
      },
    }),
    {
      name: "vendor-store",
      partialize: (state) => ({
        vendors: state.vendors,
        vendorUser: state.vendorUser,
        vendorAccessToken: state.vendorAccessToken,
      }),
    }
  )
);

