import { Link, useLocation } from "@tanstack/react-router";
import { Search, Heart, Info, Sun, Moon, AlarmClock, Building2 } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

export function Header() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const links = [
    { to: "/", label: "البحث", icon: Search },
    { to: "/favorites", label: "المفضلة", icon: Heart },
    { to: "/schedule", label: "جرعاتي", icon: AlarmClock },
    { to: "/care", label: "الرعاية", icon: Building2 },
    { to: "/about", label: "عن التطبيق", icon: Info },
  ] as const;

  return (
    <header className="sticky top-0 z-50 glass-header shadow-medical">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/dawak-icon.png"
            alt="دواك Dawak"
            className="h-11 w-11 rounded-2xl object-cover shadow-medical"
          />
          <span className="text-lg font-bold text-primary-foreground tracking-tight">
            دواك
          </span>
        </Link>

        {/* Desktop nav only */}
        <nav className="hidden gap-1 md:flex items-center">
          {links.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                  active
                    ? "bg-primary-foreground/20 text-primary-foreground backdrop-blur-sm"
                    : "text-primary-foreground/75 hover:bg-primary-foreground/10 hover:text-primary-foreground"
                }`}
              >
                <link.icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
          <button
            onClick={toggleTheme}
            className="mr-2 flex h-9 w-9 items-center justify-center rounded-xl text-primary-foreground/75 hover:bg-primary-foreground/10 hover:text-primary-foreground transition-all duration-300"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
}
