import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import { searchDrugs, type Drug } from "@/lib/api";
import { SearchBar } from "@/components/SearchBar";
import { DrugCard } from "@/components/DrugCard";
import { useFavorites } from "@/hooks/use-favorites";
import { motion } from "framer-motion";
import { Search, Phone, Code } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "معلومات الدواء - دليلك الشامل للبحث عن الأدوية" },
      { name: "description", content: "ابحث عن الأدوية، اعرف الأسعار والبدائل المتاحة بسهولة" },
      { property: "og:title", content: "معلومات الدواء - دليلك الشامل للبحث عن الأدوية" },
      { property: "og:description", content: "ابحث عن الأدوية، اعرف الأسعار والبدائل المتاحة بسهولة" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Drug[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const { isFavorite, toggleFavorite } = useFavorites();

  const handleSearch = useCallback(async () => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    const data = await searchDrugs(query.trim());
    setResults(data);
    setLoading(false);
  }, [query]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      {/* Hero section */}
      {!searched && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 text-center"
        >
          <div className="mx-auto mb-5 animate-float">
            <img
              src="/logo.png"
              alt="معلومات الدواء"
              className="mx-auto h-28 w-28 object-contain drop-shadow-lg"
            />
          </div>
          <h1 className="text-3xl font-black text-gradient">معلومات الدواء</h1>
          <p className="mt-2 text-base font-medium text-muted-foreground">
            دليلك الشامل للبحث عن الأدوية، التركيب، الاستخدام، والبدائل
          </p>
        </motion.div>
      )}

      {/* Search */}
      <div className="mb-6">
        <SearchBar
          value={query}
          onChange={setQuery}
          onSubmit={handleSearch}
          loading={loading}
        />
      </div>

      {/* Results */}
      {loading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse rounded-2xl glass p-4 shadow-card">
              <div className="flex gap-4">
                <div className="h-20 w-20 rounded-xl bg-secondary/50" />
                <div className="flex flex-1 flex-col justify-center gap-2">
                  <div className="h-4 w-3/4 rounded bg-secondary/50" />
                  <div className="h-5 w-1/3 rounded bg-secondary/50" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="space-y-3">
          <p className="text-sm font-semibold text-muted-foreground">
            تم العثور على {results.length} نتيجة
          </p>
          {results.map((drug, i) => (
            <DrugCard
              key={drug.id}
              drug={drug}
              index={i}
              isFavorite={isFavorite(drug.id)}
              onToggleFavorite={() => toggleFavorite(drug)}
            />
          ))}
        </div>
      )}

      {!loading && searched && results.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-12 text-center"
        >
          <Search className="mx-auto h-16 w-16 text-muted-foreground/30" />
          <p className="mt-4 text-lg font-bold text-muted-foreground">
            لا توجد نتائج
          </p>
          <p className="mt-1 text-sm text-muted-foreground/70">
            حاول البحث باسم مختلف
          </p>
        </motion.div>
      )}

      {/* Promo Banner */}
      {!searched && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-10 rounded-3xl gradient-promo p-6 text-white shadow-premium"
        >
          <div className="flex items-center gap-3 mb-3">
            <Code className="h-6 w-6" />
            <h2 className="text-lg font-bold">لو عايز أي فكرة برمجية تساعدك</h2>
          </div>
          <p className="text-sm text-white/80 leading-relaxed mb-4">
            إذا كان موقع أو تطبيق أو برنامج، تواصل معي وهنفذهالك باحترافية
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:01205669854"
              className="flex items-center gap-2 rounded-2xl bg-white/20 backdrop-blur-sm px-4 py-2.5 text-sm font-bold text-white border border-white/20 hover:bg-white/30 transition-all"
            >
              <Phone className="h-4 w-4" />
              01205669854
            </a>
            <a
              href="tel:01008317208"
              className="flex items-center gap-2 rounded-2xl bg-white/20 backdrop-blur-sm px-4 py-2.5 text-sm font-bold text-white border border-white/20 hover:bg-white/30 transition-all"
            >
              <Phone className="h-4 w-4" />
              01008317208
            </a>
          </div>
        </motion.div>
      )}

      {/* Footer */}
      <p className="mt-8 text-center text-xs font-medium text-muted-foreground/50">
        تم الصنع والتطوير بواسطة مينا فيلبس
      </p>
    </div>
  );
}
