// 📂 src/api/menu.ts

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  description: string;
  is_available: boolean; // ✅ include this for UI control
  food_type:string;
}

export interface OrderItem extends MenuItem {
  quantity: number;
}

const API_BASE = "http://127.0.0.1:8000";

// ✅ NEW: filter params type
export interface MenuFilters {
  search?: string;
  available?: string; // "true" | "false" | ""
  sort?: string; // "low" | "high"
}

// ✅ UPDATED FUNCTION
export async function fetchMenuItems(filters: MenuFilters = {}): Promise<MenuItem[]> {

  let query = "?";

  if (filters.search) query += `search=${filters.search}&`;
  if (filters.available) query += `available=${filters.available}&`;

  const res = await fetch(`${API_BASE}/myapp/api/food/${query}`);

  if (!res.ok) throw new Error("Failed to fetch menu");

  let data = await res.json();

  // ✅ Sorting (frontend)
  if (filters.sort === "low") {
    data.sort((a: any, b: any) => a.price - b.price);
  } else if (filters.sort === "high") {
    data.sort((a: any, b: any) => b.price - a.price);
  }

  // ❗ IMPORTANT CHANGE:
  // DO NOT filter availability here anymore
  // Let UI decide what to show/disable

  return data.map((item: any) => ({
    id: String(item.id),
    name: item.name,
    price: parseFloat(item.price),
    description: item.description,
    is_available: item.is_available,
  }));
}