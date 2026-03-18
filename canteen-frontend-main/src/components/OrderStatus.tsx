import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import notificationSound from "@/assets/notification.mp3";

const API = "http://127.0.0.1:8000/myapp/api";

const steps = [
  { key: "pending", label: "Order Received", icon: "🧾" },
  { key: "cooking", label: "Cooking", icon: "👨‍🍳" },
  { key: "ready", label: "Ready", icon: "🍽️" },
  { key: "served", label: "Served", icon: "✅" }
];

function OrderStatus({
  orderId,
  onNewOrder
}: {
  orderId: number;
  onNewOrder: () => void;
}) {

  const [status, setStatus] = useState("pending");
  const [showReadyPopup, setShowReadyPopup] = useState(false);

  const audio = new Audio(notificationSound);

  useEffect(() => {

    const fetchStatus = async () => {
      const res = await fetch(`${API}/order/${orderId}/`);
      const data = await res.json();

      if (data.status === "ready" && status !== "ready") {
        audio.play();
        setShowReadyPopup(true);
      }

      setStatus(data.status);
    };

    fetchStatus();

    const interval = setInterval(fetchStatus, 5000);

    return () => clearInterval(interval);

  }, [orderId, status]);

  const currentStep = steps.findIndex(s => s.key === status);
  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-6">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >

        <h2 className="text-center text-2xl font-bold mb-8">
          Order Status
        </h2>

        {/* Progress Bar */}
        <div className="relative w-full h-2 bg-gray-200 rounded-full mb-10">

          <motion.div
            className="absolute left-0 top-0 h-2 bg-green-500 rounded-full"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6 }}
          />

        </div>

        {/* Steps */}
        <div className="flex justify-between">

          {steps.map((step, index) => {

            const completed = index <= currentStep;

            return (
              <div key={step.key} className="flex flex-col items-center w-20">

                <motion.div
                  animate={{
                    scale: completed ? 1.1 : 1,
                    backgroundColor: completed ? "#22c55e" : "#e5e7eb"
                  }}
                  className="flex h-12 w-12 items-center justify-center rounded-full text-xl"
                >
                  {step.icon}
                </motion.div>

                <p
                  className={`mt-2 text-center text-sm ${
                    completed ? "text-green-600 font-semibold" : "text-gray-400"
                  }`}
                >
                  {step.label}
                </p>

              </div>
            );
          })}

        </div>

        {/* Status message */}
        <div className="mt-10 text-center text-lg font-semibold">

          {status === "pending" && "🧾 Order received"}
          {status === "cooking" && "👨‍🍳 Cooking your food"}
          {status === "ready" && "🍽️ Your food is ready!"}
          {status === "served" && "✅ Order completed"}

        </div>

        {/* New order button */}
        {status === "served" && (
          <button
            onClick={onNewOrder}
            className="mt-8 w-full rounded-lg bg-primary py-3 font-semibold text-primary-foreground"
          >
            Place Another Order
          </button>
        )}

      </motion.div>

      {/* READY POPUP */}
      {showReadyPopup && (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="fixed inset-0 flex items-center justify-center bg-black/50"
        >
          <div className="bg-white rounded-xl p-8 text-center">

            <h2 className="text-2xl font-bold mb-4">
              🍽 Your food is ready!
            </h2>

            <p className="mb-6">
              Please collect your order from the counter.
            </p>

            <button
              onClick={() => setShowReadyPopup(false)}
              className="rounded-lg bg-primary px-6 py-2 text-white"
            >
              OK
            </button>

          </div>
        </motion.div>
      )}

    </div>
  );
}

export default OrderStatus;