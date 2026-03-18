import { useState } from "react";
import { motion } from "framer-motion";

interface NameEntryProps {
  onSubmit: (name: string, table: string) => void;
}

const NameEntry = ({ onSubmit }: NameEntryProps) => {
  const [name, setName] = useState("");
  const [table, setTable] = useState<string | null>(null);

  const tables = Array.from({ length: 12 }, (_, i) => String(i + 1));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && table) {
      onSubmit(name.trim(), table);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >

        {/* Title */}
        <div className="mb-8 text-center">
          <h1 className="font-heading text-3xl font-bold text-foreground">
            Welcome to the Canteen
          </h1>
          <p className="mt-3 text-muted-foreground">
            Enter your name and select your table to start ordering.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Name input */}
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            maxLength={50}
            className="w-full rounded-lg border border-border bg-card px-4 py-3"
          />

          {/* Table grid */}
          <div>
            <p className="mb-3 text-sm font-semibold text-muted-foreground">
              Select Table
            </p>

            <div className="grid grid-cols-4 gap-3">
              {tables.map((t) => (
                <button
                  type="button"
                  key={t}
                  onClick={() => setTable(t)}
                  className={`rounded-lg border py-3 font-semibold transition
                    ${
                      table === t
                        ? "bg-primary text-white border-primary"
                        : "bg-card border-border"
                    }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={!name.trim() || !table}
            className="w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground disabled:opacity-40"
          >
            Start Ordering
          </button>

        </form>

      </motion.div>
    </div>
  );
};

export default NameEntry;