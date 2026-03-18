import { motion } from "framer-motion";
import type { MenuItem } from "@/data/menu";

interface FoodCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

const FoodCard = ({ item, quantity, onAdd, onRemove }: FoodCardProps) => {
  return (
    <motion.div
      layout
      className="flex flex-col justify-between rounded-lg border border-border bg-card p-4"
    >
      <div>
        <h3 className="font-heading text-base font-bold leading-tight text-foreground">
          {item.name}
        </h3>
        <p className="mt-1 font-heading text-lg font-bold text-primary">
          ₹{item.price}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-end gap-3">
        {quantity > 0 && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            onClick={onRemove}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background font-body text-lg font-semibold text-foreground"
          >
            −
          </motion.button>
        )}
        {quantity > 0 && (
          <motion.span
            key={quantity}
            initial={{ scale: 1.3 }}
            animate={{ scale: 1 }}
            className="min-w-[1.25rem] text-center font-body text-base font-semibold text-foreground"
          >
            {quantity}
          </motion.span>
        )}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={onAdd}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-primary font-body text-lg font-semibold text-primary-foreground"
        >
          +
        </motion.button>
      </div>
    </motion.div>
  );
};

export default FoodCard;
