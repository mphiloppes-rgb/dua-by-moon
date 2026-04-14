import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pill } from "lucide-react";

export function SplashScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, oklch(0.30 0.18 270), oklch(0.40 0.22 255), oklch(0.35 0.16 195))",
          }}
        >
          {/* Animated rings */}
          <div className="absolute">
            <div className="splash-ring h-32 w-32 rounded-full border-2 border-white/20" />
          </div>
          <div className="absolute" style={{ animationDelay: "0.5s" }}>
            <div className="splash-ring h-32 w-32 rounded-full border-2 border-white/10" style={{ animationDelay: "0.5s" }} />
          </div>

          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="relative flex flex-col items-center gap-4"
          >
            <div className="splash-pulse flex h-24 w-24 items-center justify-center rounded-3xl bg-white/15 backdrop-blur-xl border border-white/25 shadow-glow">
              <Pill className="h-12 w-12 text-white" />
            </div>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-4xl font-black text-white tracking-tight"
            >
              دوا
            </motion.h1>
            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm font-semibold text-white/70"
            >
              مساعدك الطبي الذكي
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
