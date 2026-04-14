import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function SplashScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, hsl(168, 75%, 28%), hsl(195, 70%, 32%), hsl(210, 30%, 15%))",
          }}
        >
          {/* Animated rings */}
          <div className="absolute">
            <div className="splash-ring h-40 w-40 rounded-full border-2 border-white/15" />
          </div>
          <div className="absolute">
            <div className="splash-ring h-40 w-40 rounded-full border border-white/8" style={{ animationDelay: "0.6s" }} />
          </div>

          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="relative flex flex-col items-center gap-5"
          >
            <div className="splash-pulse rounded-3xl overflow-hidden shadow-glow">
              <img
                src="/logo.png"
                alt="معلومات الدواء"
                className="h-28 w-28 object-contain bg-white/10 backdrop-blur-xl p-2 rounded-3xl border border-white/20"
              />
            </div>
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-3xl font-black text-white tracking-tight"
            >
              معلومات الدواء
            </motion.h1>
            <motion.p
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-sm font-semibold text-white/60"
            >
              دليلك الشامل للبحث عن الأدوية
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
