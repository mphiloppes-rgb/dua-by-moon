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
          style={{ background: "linear-gradient(145deg, hsl(204 62% 15%), hsl(158 58% 19%))" }}
        >
          <video className="absolute inset-0 h-full w-full object-cover opacity-70" src="/dawak-splash.mp4" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/25 via-slate-950/25 to-slate-950/75" />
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
              className="splash-pulse relative z-10"
            >
              <img
                src="/dawak-logo.png"
                alt="دواك Dawak"
                className="h-36 w-64 object-contain drop-shadow-[0_0_36px_hsl(158,72%,45%,0.42)]"
              />
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ y: 25, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6, ease: "easeOut" }}
              className="relative z-10 text-3xl font-black text-white tracking-tight"
            >
              دواك
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6, ease: "easeOut" }}
              className="relative z-10 text-sm font-semibold text-white/75"
            >
              صحتك ليها ميعاد… دواك في ميعاده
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
