import { createFileRoute, Link } from "@tanstack/react-router";
import { useFavorites } from "@/hooks/use-favorites";
import { DrugCard } from "@/components/DrugCard";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [
      { title: "المفضلة - معلومات الدواء" },
      { name: "description", content: "قائمة الأدوية المحفوظة في المفضلة" },
    ],
  }),
  component: FavoritesPage,
});

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};

function FavoritesPage() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-2xl px-4 py-6"
    >
      <h1 className="mb-6 text-2xl font-extrabold text-foreground">المفضلة</h1>

      {favorites.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mt-16 text-center"
        >
          <Heart className="mx-auto h-16 w-16 text-muted-foreground/20" />
          <p className="mt-4 text-lg font-bold text-muted-foreground">
            لا توجد أدوية محفوظة
          </p>
          <p className="mt-1 text-sm text-muted-foreground/60">
            ابحث عن دواء واضغط على القلب لحفظه هنا
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-2xl gradient-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-medical transition-all duration-300 hover:opacity-90 active:scale-95"
          >
            ابدأ البحث
          </Link>
        </motion.div>
      ) : (
        <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-3">
          {favorites.map((drug, i) => (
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
    </motion.div>
  );
}
