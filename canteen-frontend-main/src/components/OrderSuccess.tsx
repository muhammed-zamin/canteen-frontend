import { motion } from "framer-motion";

interface OrderSuccessProps {
  customerName: string;
  tableNumber: string;
  onNewOrder: () => void;
  onViewStatus: () => void;
}

const OrderSuccess = ({ customerName, tableNumber, onNewOrder, onViewStatus }: OrderSuccessProps) => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", damping: 20 }}
        className="w-full max-w-sm text-center"
      >
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
          <span className="text-4xl">✓</span>
        </div>

        <h1 className="font-heading text-2xl font-bold text-foreground">
          Order Placed!
        </h1>

        <p className="mt-3 font-body text-muted-foreground">
          {customerName}, your order has been sent to the kitchen.
          <br />
          We'll call your name at <span className="font-semibold text-foreground">Table {tableNumber}</span>.
        </p>

        {/* View status button */}
        <button
          onClick={onViewStatus}
          className="mt-8 w-full rounded-lg bg-primary py-3 font-body text-sm font-semibold text-primary-foreground"
        >
          View Order Status
        </button>

        {/* Optional second button */}
        <button
          onClick={onNewOrder}
          className="mt-3 w-full rounded-lg border border-border bg-card py-3 font-body text-sm font-semibold text-foreground"
        >
          Place Another Order
        </button>
      </motion.div>
    </div>
  );
};

export default OrderSuccess;
