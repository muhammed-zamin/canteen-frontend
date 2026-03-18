import { motion } from "framer-motion";
import type { OrderItem } from "@/data/menu";
import { placeOrder } from "@/data/order";

interface OrderConfirmationProps {
  items: OrderItem[];
  customerName: string;
  tableNumber: string;
  onConfirm: () => void;
  onClose: () => void;
}

const OrderConfirmation = ({
  items,
  customerName,
  tableNumber,
  onConfirm,
  onClose,
}: OrderConfirmationProps) => {
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end bg-foreground/40"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 28, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full rounded-t-2xl bg-card px-5 pb-8 pt-5"
        style={{ maxHeight: "80vh", overflowY: "auto" }}
      >
        <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-border" />

        <h2 className="font-heading text-2xl font-bold text-foreground">
          Your Order
        </h2>
        <p className="mt-1 font-body text-sm text-muted-foreground">
          {customerName} · Table {tableNumber}
        </p>

        <div className="mt-6 space-y-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b border-border pb-3"
            >
              <div>
                <p className="font-body text-sm font-semibold text-foreground">
                  {item.name}
                </p>
                <p className="font-body text-xs text-muted-foreground">
                  ×{item.quantity}
                </p>
              </div>
              <p className="font-heading text-base font-bold text-foreground">
                ₹{item.price * item.quantity}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <p className="font-heading text-xl font-bold text-foreground">Total</p>
          <p className="font-heading text-xl font-bold text-primary">₹{total}</p>
        </div>

        <button
          onClick={async () => {
  try {
    await placeOrder(tableNumber, customerName, items);
    onConfirm();
  } catch (err) {
    alert("Failed to place order");
  }
}}
          className="mt-6 w-full rounded-lg bg-primary py-3.5 font-body text-base font-semibold text-primary-foreground"
        >
          Confirm Order
        </button>
        <button
          onClick={onClose}
          className="mt-2 w-full rounded-lg py-3 font-body text-sm font-semibold text-muted-foreground"
        >
          Go Back
        </button>
      </motion.div>
    </motion.div>
  );
};

export default OrderConfirmation;
