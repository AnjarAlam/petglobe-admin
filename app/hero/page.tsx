"use client";

import React, { useEffect, useRef, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Trash2, Image as ImageIcon, AlertCircle } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
const FILE_BASE = API_BASE.replace("/api", "");

export default function HeroAdmin() {
  // --- state ---
  const [heroes, setHeroes] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);
  const [uploadingId, setUploadingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const addFileRef = useRef<HTMLInputElement>(null);

  const getToken = () => {
    try {
      return localStorage.getItem("accessToken") || "";
    } catch {
      return "";
    }
  };

  const buildImageUrl = (imgPathOrUrl: string) => {
    if (!imgPathOrUrl) return "";
    if (imgPathOrUrl.startsWith("http://") || imgPathOrUrl.startsWith("https://")) {
      return imgPathOrUrl;
    }
    const clean = imgPathOrUrl.replace(/^\/+/, "");
    return `${FILE_BASE}/uploads/${clean.replace(/\\/g, "/")}`;
  };

  const fetchHeroes = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_BASE}/hero`);
      const data = await res.json();
      if (!res.ok) {
        setHeroes([]);
        if (data?.message) setError(data.message);
      } else {
        setHeroes(data.heroes || []);
      }
    } catch (err: any) {
      console.error(err);
      setError("Failed to fetch hero images.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHeroes();
  }, []);

  const handleAddNew = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAdding(true);
    setError("");
    try {
      const token = getToken();
      const formData = new FormData();
      formData.append("heroImage", file);

      const res = await fetch(`${API_BASE}/hero/add`, {
        method: "POST",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Add image failed");

      setHeroes((prev) => [data.hero, ...prev]);
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Add image error");
    } finally {
      setAdding(false);
      if (addFileRef.current) addFileRef.current.value = "";
    }
  };

  const handleReplace = async (e: React.ChangeEvent<HTMLInputElement>, id: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingId(id);
    setError("");
    try {
      const token = getToken();
      const formData = new FormData();
      formData.append("heroImage", file);

      const res = await fetch(`${API_BASE}/hero/image-upload/${id}`, {
        method: "PUT",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Replace failed");

      setHeroes((prev) => prev.map((h) => (h._id === id ? data.hero : h)));
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Replace error");
    } finally {
      setUploadingId(null);
    }
  };

  // --- Delete with toast confirmation ---
  const handleDelete = async (id: string) => {
    // show toast confirmation
    const confirmed = await new Promise<boolean>((resolve) => {
      const toastId = toast(
        (t) => (
          <div className="flex flex-col gap-2">
            <span>Are you sure you want to delete this image?</span>
            <div className="flex justify-end gap-2 mt-2">
              <button
                onClick={() => {
                  resolve(true);
                  toast.dismiss(t.id);
                }}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Yes
              </button>
              <button
                onClick={() => {
                  resolve(false);
                  toast.dismiss(t.id);
                }}
                className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400"
              >
                No
              </button>
            </div>
          </div>
        ),
        { duration: Infinity }
      );
    });

    if (!confirmed) return;

    setDeletingId(id);
    setError("");
    try {
      const token = getToken();
      const res = await fetch(`${API_BASE}/hero/${id}`, {
        method: "DELETE",
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.message || "Delete failed");

      setHeroes((prev) => prev.filter((h) => h._id !== id));
      toast.success("Image deleted successfully!");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Delete error");
      toast.error(err.message || "Delete error");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Toaster */}
      <Toaster position="top-right" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Hero Section Settings</h1>
          <p className="text-muted-foreground">Manage the homepage hero images</p>
        </div>

        {/* Top Add */}
        <div className="flex items-center">
          <label className="flex items-center gap-2 cursor-pointer">
            <Upload className="h-5 w-5" />
            <span className="text-sm">Add New Image</span>
            <input ref={addFileRef} type="file" accept="image/*" onChange={handleAddNew} className="hidden" />
          </label>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 p-3 text-sm text-red-800 bg-red-100 rounded-lg">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      )}

      {/* Top Upload Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="h-5 w-5" />
            Upload / Add New Hero Image
          </CardTitle>
          <CardDescription>Recommended size: 1920 × 600 px (or similar aspect ratio)</CardDescription>
        </CardHeader>
        <CardContent>
          <label className="block">
            <div className="flex items-center justify-center h-40 border-2 border-dashed rounded-lg bg-background hover:border-primary cursor-pointer transition-colors">
              <div className="text-center">
                {adding ? (
                  <div className="flex flex-col items-center gap-2">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary" />
                    <span className="text-sm text-muted-foreground">Adding…</span>
                  </div>
                ) : (
                  <>
                    <ImageIcon className="mx-auto mb-2 h-10 w-10 text-muted-foreground" />
                    <div className="text-sm text-muted-foreground">Click to select a file (adds new image)</div>
                  </>
                )}
              </div>
            </div>
            <input ref={addFileRef} type="file" accept="image/*" onChange={handleAddNew} className="hidden" />
          </label>
        </CardContent>
      </Card>

      {/* Grid of images */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ImageIcon className="h-5 w-5" />
            Current Hero Images
          </CardTitle>
          <CardDescription>All uploaded hero images (hover to Replace / Delete)</CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="p-6 text-center text-muted-foreground">Loading…</div>
          ) : heroes.length === 0 ? (
            <div className="p-6 text-center text-muted-foreground">No hero images yet. Add one above.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {heroes.map((h) => (
                <div key={h._id} className="relative group rounded-lg overflow-hidden border border-border">
                  <img src={buildImageUrl(h.image)} alt={h.title || "hero"} className="w-full h-48 object-cover" />

                  <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <label className="p-2 bg-white rounded-full shadow cursor-pointer hover:bg-green-400 hover:text-white">
                      {uploadingId === h._id ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-700" />
                      ) : (
                        <Upload className="h-5 w-5 text-gray-700" />
                      )}
                      <input type="file" accept="image/*" onChange={(e) => handleReplace(e, h._id)} className="hidden" />
                    </label>

                    <button
                      onClick={() => handleDelete(h._id)}
                      className="p-2 bg-white rounded-full shadow hover:bg-red-500 hover:text-white transition"
                    >
                      {deletingId === h._id ? (
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white" />
                      ) : (
                        <Trash2 className="h-5 w-5 text-gray-700" />
                      )}
                    </button>
                  </div>

                  <div className="p-3 bg-card">
                    <div className="text-xs text-muted-foreground mt-2">
                      Uploaded: {h.createdAt ? new Date(h.createdAt).toLocaleString() : "-"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
