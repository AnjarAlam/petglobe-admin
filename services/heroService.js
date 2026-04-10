const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export const addHeroImage = async (formData) => {
  const res = await fetch(`${API_BASE}/hero/add`, {
    method: "POST",
    body: formData, // Do NOT add Content-Type
  });

  const data = await res.json();
  if (!data.success) throw new Error(data.message);
  return data.hero;
};

// ✅ Upload or Update Hero Section
export const updateHeroSection = async (id, formData) => {
  const res = await fetch(`${API_BASE}/hero/image-upload/${id}`, {
    method: "PUT",
    body: formData,
  });

  const data = await res.json();
  if (!data.success) throw new Error(data.message);
  return data.hero;
};

// ✅ Get Hero Section (Public)
export const getHeroSection = async () => {
  const res = await fetch(`${API_BASE}/hero`);
  const data = await res.json();

  if (!data.success) throw new Error(data.message);
  return data.heroes; // not data.hero because controller returns heroes array
};


// ✅ Delete Hero Section
export const deleteHeroSection = async (id) => {
  const res = await fetch(`${API_BASE}/hero/${id}`, {
    method: "DELETE",
  });

  const data = await res.json();
  if (!data.success) throw new Error(data.message);
  return data;
};