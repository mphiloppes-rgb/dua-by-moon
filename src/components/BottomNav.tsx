import { Link, useLocation } from "@tanstack/react-router";
import { Search, Heart, Info, Sun, Moon, AlarmClock, Building2 } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/use-theme";

const links = [
  { to: "/", label: "البحث", icon: Search },
  { to: "/favorites", label: "المفضلة", icon: Heart },
  { to: "/schedule", label: "جرعاتي", icon: AlarmClock },
  { to: "/care", label: "الرعاية", icon: Building2 },
  { to: "/about", label: "عن التطبيق", icon: Info },
] as const;

export function BottomNav() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="glass-bottom-nav mx-3 mb-3 rounded-3xl px-2 py-2">
        <div className="flex items-center justify-around">
          {links.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className="relative flex flex-col items-center gap-0.5 px-4 py-2"
              >
                <div className="relative">
                  {active && (
                    <motion.div
                      layoutId="bottomNavIndicator"
                      className="absolute -inset-2.5 rounded-2xl gradient-primary opacity-15"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <motion.div
                    animate={active ? { scale: 1.15, y: -2 } : { scale: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 25 }}
                  >
                    <link.icon
                      className={`h-5 w-5 transition-colors duration-300 ${
                        active ? "text-primary" : "text-muted-foreground"
                      }`}
                      strokeWidth={active ? 2.5 : 2}
                    />
                  </motion.div>
                </div>
                <motion.span
                  animate={active ? { opacity: 1, y: 0 } : { opacity: 0.6, y: 0 }}
                  className={`text-[10px] font-bold transition-colors duration-300 ${
                    active ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </motion.span>
              </Link>
            );
          })}
          {/* Theme toggle in bottom nav */}
          <button
            onClick={toggleTheme}
            className="flex flex-col items-center gap-0.5 px-4 py-2"
          >
            <motion.div
              whileTap={{ rotate: 180, scale: 0.8 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5 text-muted-foreground" />
              ) : (
                <Moon className="h-5 w-5 text-muted-foreground" />
              )}
            </motion.div>
            <span className="text-[10px] font-bold text-muted-foreground opacity-60">
              {theme === "dark" ? "نهاري" : "ليلي"}
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
}
