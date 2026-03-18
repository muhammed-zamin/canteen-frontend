import { useState, useMemo, useCallback, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { fetchMenuItems, type MenuItem, type OrderItem } from "@/data/menu";
import NameEntry from "../components/NameEntry";
import FoodCard from "../components/FoodCard";
import OrderBar from "../components/OrderBar";
import OrderConfirmation from "../components/OrderConfirmation";
import OrderSuccess from "../components/OrderSuccess";
import OrderStatus from "../components/OrderStatus";

type AppState = "name" | "menu" | "confirm" | "success" | "status";

const API = "http://127.0.0.1:8000/myapp/api";

const Index = () => {

  const [tableNumber, setTableNumber] = useState("");
  const [state, setState] = useState<AppState>("name");
  const [customerName, setCustomerName] = useState("");
  const [orderMap, setOrderMap] = useState<Record<string, number>>({});
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [availability, setAvailability] = useState("");
  const [sort, setSort] = useState("");
  const [menu, setMenu] = useState([]);
  const [orderId, setOrderId] = useState<number | null>(null);

  useEffect(() => {
    fetchMenuItems()
      .then((items) => {
        setMenuItems(items);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const orderItems: OrderItem[] = useMemo(
    () =>
      menuItems
        .filter((item) => (orderMap[item.id] || 0) > 0)
        .map((item) => ({ ...item, quantity: orderMap[item.id] })),
    [orderMap, menuItems]
  );

  const addItem = useCallback((id: string) => {
    setOrderMap((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }, []);

  const removeItem = useCallback((id: string) => {
    setOrderMap((prev) => {
      const next = { ...prev };
      if (next[id] > 1) next[id]--;
      else delete next[id];
      return next;
    });
  }, []);

  // ⭐ Function to send order to Django
  const placeOrder = async () => {
    const res = await fetch(`${API}/orders/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        customer_name: customerName,
        table_number: tableNumber,
        items: orderItems.map((item) => ({
          food_item: Number(item.id),
          quantity: item.quantity,
        })),
      }),
    });

    if (!res.ok) {
      throw new Error("Failed to place order");
    }

    return res.json();
  };

  // ⭐ Called when user confirms order
  const handleConfirmOrder = async () => {
    try {
      const data = await placeOrder();
      setOrderId(data.id);
      setState("success");
    } catch (err) {
      console.error(err);
      alert("Order failed. Please try again.");
    }
  };

  if (state === "name") {
    return (
  <NameEntry
  onSubmit={(name, table) => {
    setCustomerName(name);
    setTableNumber(table);
    setState("menu");
  }}
/>
    );
  }

  if (state === "success") {
  return (
    <OrderSuccess
      customerName={customerName}
      tableNumber={tableNumber}
      onViewStatus={() => setState("status")}
      onNewOrder={() => {
        setOrderMap({});
        setOrderId(null);
        setState("menu");
      }}
    />
  );
}
if (state === "status" && orderId) {
  return (
    <OrderStatus
      orderId={orderId}
      onNewOrder={() => {
        setOrderMap({});
        setOrderId(null);
        setState("menu");
      }}
    />
  );
}

  return (
    <div className="min-h-screen pb-28">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 px-4 py-3 backdrop-blur-sm">
        <div className="mx-auto max-w-2xl">
          <p className="font-body text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Table {tableNumber}
          </p>
          <p className="font-body text-sm text-foreground">
            Ordering for: <span className="font-semibold">{customerName}</span>
          </p>
        </div>
      </header>

      {/* Menu */}
      <main className="mx-auto max-w-2xl px-4 py-6">
        {loading && (
          <p className="text-center font-body text-muted-foreground">
            Loading menu…
          </p>
        )}

        {error && (
          <p className="text-center font-body text-destructive">
            Could not load menu. Make sure your Django server is running.
          </p>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {menuItems.map((item) => (
              <FoodCard
                key={item.id}
                item={item}
                quantity={orderMap[item.id] || 0}
                onAdd={() => addItem(item.id)}
                onRemove={() => removeItem(item.id)}
              />
            ))}
          </div>
        )}
      </main>

      <OrderBar items={orderItems} onPlaceOrder={() => setState("confirm")} />

      <AnimatePresence>
        {state === "confirm" && (
          <OrderConfirmation
            items={orderItems}
            customerName={customerName}
            tableNumber={tableNumber}
            onConfirm={handleConfirmOrder}
            onClose={() => setState("menu")}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
//