import { art } from "./art";

const API = process.env.NEXT_PUBLIC_API_URL;
const looks = { Fruit: ["🥭", "from-amber-100 to-amber-300"], Vegetable: ["🥔", "from-lime-100 to-lime-300"], "Rice & Grain": ["🌾", "from-yellow-100 to-yellow-300"], Fish: ["🐟", "from-sky-100 to-sky-300"], "Honey & Dairy": ["🍯", "from-orange-100 to-orange-300"], Spice: ["🌶️", "from-rose-100 to-rose-300"] };

export const formatDate = (d) => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const look = (category) => looks[category] || ["🌱", "from-green-100 to-green-300"];

// params: search, category, district, sort, page, limit, available
export async function getBatches(params = {}) {
  const empty = { batches: [], total: 0, page: 1, totalPages: 0 };
  try {
    const query = new URLSearchParams(Object.entries(params).filter(([, v]) => v));
    const res = await fetch(`${API}/api/batches?${query}`, { cache: "no-store" });
    const data = await res.json();
    return {
      ...data,
      batches: data.batches.map((b) => ({
        id: b._id, title: b.title, crop: b.cropName, image: b.image || art(b.category, b.cropName), farm: b.farmName, district: b.district, price: b.pricePerKg, date: formatDate(b.harvestDate),
        total: b.totalKg, sold: b.totalKg - b.availableKg, icon: look(b.category)[0], tone: look(b.category)[1],
      })),
    };
  } catch {
    return empty;
  }
}

export async function getBatch(id) {
  try {
    const res = await fetch(`${API}/api/batches/${id}`, { cache: "no-store" });
    return res.ok ? res.json() : null;
  } catch {
    return null;
  }
}

export async function getPublicStats() {
  try {
    const res = await fetch(`${API}/api/batches/stats`, { cache: "no-store" });
    return res.ok ? res.json() : null;
  } catch {
    return null;
  }
}
