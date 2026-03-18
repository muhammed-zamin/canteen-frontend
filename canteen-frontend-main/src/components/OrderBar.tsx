import { motion, AnimatePresence } from "framer-motion";
import type { OrderItem } from "@/data/menu";

interface OrderBarProps {
  items: OrderItem[];
  onPlaceOrder: () => void;
}

const OrderBar = ({ items, onPlaceOrder }: OrderBarProps) => {
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const totalPrice = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    <AnimatePresence>
      {totalItems > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card px-4 py-3 shadow-lg"
        >
          <div className="mx-auto flex max-w-2xl items-center justify-between">
            <div>
              <p className="font-body text-sm text-muted-foreground">
                {totalItems} {totalItems === 1 ? "item" : "items"}
              </p>
              <motion.p
                key={totalPrice}
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                className="font-heading text-xl font-bold text-foreground"
              >
                ₹{totalPrice}
              </motion.p>
            </div>
            <button
              onClick={onPlaceOrder}
              className="rounded-lg bg-primary px-6 py-3 font-body text-base font-semibold text-primary-foreground"
            >
              Place Order
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OrderBar;
