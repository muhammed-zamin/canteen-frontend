import type { OrderItem } from "./menu";

const API_BASE = "http://127.0.0.1:8000";

export async function placeOrder(
  tableNumber: string,
  customerName: string,
  items: OrderItem[]
) {
  const response = await fetch(`${API_BASE}/myapp/api/orders/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      customer_name: customerName,
      table_number: parseInt(tableNumber),
      items: items.map((item) => ({
        food_item: parseInt(item.id),   // IMPORTANT FIX
        quantity: item.quantity,
      })),
    }),
  });

  if (!response.ok) {
    throw new Error("Order failed");
  }

  return response.json();
}