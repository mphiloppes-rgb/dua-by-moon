import { createFileRoute } from "@tanstack/react-router";
import { useState, useCallback } from "react";
import { searchDrugs, type Drug } from "@/lib/api";
import { SearchBar } from "@/components/SearchBar";
import { DrugCard } from "@/components/DrugCard";
import { useFavorites } from "@/hooks/use-favorites";
import { motion } from "framer-motion";
import { Pill, Search } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "دوا - مساعدك الطبي الذكي" },
      { name: "description", content: "ابحث عن الأدوية، اعرف الأسعار والبدائل المتاحة بسهولة" },
      { property: "og:title", content: "دوا - مساعدك الطبي الذكي" },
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
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl gradient-primary shadow-glow">
            <Pill className="h-10 w-10 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-extrabold text-gradient">دوا</h1>
          <p className="mt-2 text-base font-medium text-muted-foreground">
            مساعدك الطبي الذكي للبحث عن الأدوية والبدائل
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
    </div>
  );
}
