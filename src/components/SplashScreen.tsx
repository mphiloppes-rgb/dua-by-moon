import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function SplashScreen() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden"
          style={{
            background: "linear-gradient(145deg, hsl(215, 35%, 7%) 0%, hsl(195, 55%, 14%) 50%, hsl(162, 50%, 18%) 100%)",
          }}
        >
          {/* Ambient orbs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.3 }}
            transition={{ delay: 0.3, duration: 1.5 }}
            className="absolute inset-0"
            style={{
              background: "radial-gradient(circle at 30% 30%, hsl(162, 72%, 40% / 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 70%, hsl(195, 80%, 42% / 0.12) 0%, transparent 50%)",
            }}
          />

          {/* Rings */}
          <div className="absolute">
            <div className="splash-ring h-44 w-44 rounded-full border-2 border-white/10" />
          </div>
          <div className="absolute">
            <div className="splash-ring h-44 w-44 rounded-full border border-white/5" style={{ animationDelay: "0.7s" }} />
          </div>

          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 180, damping: 14, delay: 0.1 }}
            className="relative flex flex-col items-center gap-6"
          >
            {/* Logo with glow */}
            <motion.div
              initial={{ y: 30 }}
              animate={{ y: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.2 }}
              className="splash-pulse"
            >
              <img
                src="/logo-transparent.png"
                alt="معلومات الدواء"
                className="h-36 w-36 object-contain drop-shadow-[0_0_40px_hsl(162,72%,40%,0.4)]"
              />
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
              className="text-3xl font-black text-white tracking-tight"
            >
              معلومات الدواء
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }}
              className="text-sm font-semibold text-white/50"
            >
              دليلك الشامل للبحث عن الأدوية
            </motion.p>

            {/* Loading dots */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex gap-1.5 mt-2"
            >
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="h-1.5 w-1.5 rounded-full bg-white/30"
                  animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
