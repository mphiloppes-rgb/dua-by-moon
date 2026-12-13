import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import { searchDrugs, type Drug } from "@/lib/api";
import { SearchBar } from "@/components/SearchBar";
import { DrugCard } from "@/components/DrugCard";
import { DrugScanner } from "@/components/DrugScanner";
import { useFavorites } from "@/hooks/use-favorites";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Phone, Code, ScanLine, Sparkles, AlarmClock } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "دواك | Dawak — صحتك ليها ميعاد" },
      { name: "description", content: "ابحث عن الأدوية والأسعار والبدائل بسهولة. صحتك ليها ميعاد… دواك في ميعاده." },
      { property: "og:title", content: "دواك | Dawak — صحتك ليها ميعاد" },
      { property: "og:description", content: "ابحث عن الأدوية والأسعار والبدائل بسهولة. صحتك ليها ميعاد… دواك في ميعاده." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: HomePage,
});

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

function HomePage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Drug[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [scannerOpen, setScannerOpen] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  const runSearch = useCallback(async (q: string) => {
    if (!q.trim()) return;
    setLoading(true);
    setSearched(true);
    const data = await searchDrugs(q.trim());
    setResults(data);
    setLoading(false);
  }, []);

  const handleSearch = useCallback(() => runSearch(query), [query, runSearch]);

  const handleIdentified = useCallback((searchQuery: string) => {
    setQuery(searchQuery);
    runSearch(searchQuery);
  }, [runSearch]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      {/* Hero */}
      {!searched && (
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mb-8 text-center"
        >
          {/* Hero Logo - Large & centered */}
          <motion.div variants={fadeUp} className="relative mx-auto mb-6 flex items-center justify-center">
            {/* Outer rotating glow ring */}
            <motion.div
              className="absolute h-72 w-72 rounded-full opacity-50"
              style={{
                background: "conic-gradient(from 0deg, hsl(162,72%,45%/0.3), hsl(195,80%,50%/0.3), hsl(162,72%,45%/0.3))",
                filter: "blur(40px)",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <img
                src="/dawak-logo.png"
                alt="دواك Dawak"
                className="brand-drift h-52 w-64 md:h-64 md:w-80 object-contain drop-shadow-[0_18px_42px_hsl(158,55%,35%,0.22)]"
              />
            </motion.div>
          </motion.div>

          <motion.h1 variants={fadeUp} className="text-4xl md:text-5xl font-black text-gradient leading-tight">
            دواك
          </motion.h1>
          <motion.p variants={fadeUp} className="mt-3 text-base md:text-lg font-medium text-muted-foreground">
            صحتك ليها ميعاد… دواك في ميعاده
          </motion.p>
        </motion.div>
      )}

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="mb-3"
      >
        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={handleSearch}
          loading={loading}
        />
      </motion.div>

      {/* AI Scan CTA */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.4 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setScannerOpen(true)}
        className="mb-6 w-full flex items-center justify-center gap-2 rounded-2xl glass-strong border border-primary/25 py-3.5 text-sm font-bold text-foreground shadow-card hover:shadow-glow transition-all duration-300 group"
      >
        <div className="relative">
          <ScanLine className="h-5 w-5 text-primary" />
          <Sparkles className="h-3 w-3 text-accent absolute -top-1 -right-1 animate-pulse" />
        </div>
        <span>صور الدواء وسيتعرف عليه الذكاء الاصطناعي</span>
      </motion.button>

      <Link to="/schedule" className="mb-6 flex items-center justify-between rounded-2xl glass-strong border border-primary/15 p-4 shadow-card transition hover:shadow-premium">
        <span className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary"><AlarmClock className="h-5 w-5"/></span><span><strong className="block text-sm">نظّم مواعيد أدويتك</strong><small className="text-muted-foreground">جدول الجرعات والتنبيه الصوتي</small></span></span>
        <span className="text-primary font-bold">جرعاتي ←</span>
      </Link>

      {/* Loading */}
      {loading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl glass p-4 shadow-card"
            >
              <div className="flex gap-4">
                <div className="h-20 w-20 rounded-xl bg-secondary/50 animate-shimmer" />
                <div className="flex flex-1 flex-col justify-center gap-3">
                  <div className="h-4 w-3/4 rounded-lg bg-secondary/50 animate-shimmer" />
                  <div className="h-5 w-1/3 rounded-lg bg-secondary/50 animate-shimmer" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Results */}
      {!loading && results.length > 0 && (
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="space-y-3"
        >
          <motion.p variants={fadeUp} className="text-sm font-semibold text-muted-foreground">
            تم العثور على {results.length} نتيجة
          </motion.p>
          {results.map((drug, i) => (
            <DrugCard
              key={drug.id}
              drug={drug}
              index={i}
              isFavorite={isFavorite(drug.id)}
              onToggleFavorite={() => toggleFavorite(drug)}
            />
          ))}
        </motion.div>
      )}

      {/* No results */}
      {!loading && searched && results.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mt-12 text-center"
        >
          <Search className="mx-auto h-16 w-16 text-muted-foreground/20" />
          <p className="mt-4 text-lg font-bold text-muted-foreground">لا توجد نتائج</p>
          <p className="mt-1 text-sm text-muted-foreground/60">حاول البحث باسم مختلف أو صور الدواء</p>
        </motion.div>
      )}

      {/* Promo */}
      {!searched && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 overflow-hidden rounded-3xl gradient-promo p-6 text-white shadow-premium relative"
        >
          <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-white/5 blur-2xl" />
          <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/5 blur-2xl" />
          <div className="relative">
            <div className="flex items-center gap-3 mb-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <Code className="h-5 w-5" />
              </div>
              <h2 className="text-lg font-bold">لو عايز أي فكرة برمجية تساعدك</h2>
            </div>
            <p className="text-sm text-white/75 leading-relaxed mb-5">
              إذا كان موقع أو تطبيق أو برنامج، تواصل معي وهنفذهالك باحترافية
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:01205669854"
                className="flex items-center gap-2 rounded-2xl bg-white/15 backdrop-blur-sm px-5 py-2.5 text-sm font-bold text-white border border-white/15 hover:bg-white/25 transition-all duration-300"
              >
                <Phone className="h-4 w-4" />
                01205669854
              </a>
              <a
                href="tel:01008317208"
                className="flex items-center gap-2 rounded-2xl bg-white/15 backdrop-blur-sm px-5 py-2.5 text-sm font-bold text-white border border-white/15 hover:bg-white/25 transition-all duration-300"
              >
                <Phone className="h-4 w-4" />
                01008317208
              </a>
            </div>
          </div>
        </motion.div>
      )}

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="mt-10 text-center text-xs font-medium text-muted-foreground/40"
      >
        تم الصنع والتطوير بواسطة مينا فيلبس
      </motion.p>

      {/* Scanner Modal */}
      <AnimatePresence>
        {scannerOpen && (
          <DrugScanner
            onIdentified={handleIdentified}
            onClose={() => setScannerOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
