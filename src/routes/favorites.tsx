import { createFileRoute, Link } from "@tanstack/react-router";
import { useFavorites } from "@/hooks/use-favorites";
import { DrugCard } from "@/components/DrugCard";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [
      { title: "المفضلة - دوا" },
      { name: "description", content: "قائمة الأدوية المحفوظة في المفضلة" },
    ],
  }),
  component: FavoritesPage,
});

function FavoritesPage() {
  const { favorites, toggleFavorite, isFavorite } = useFavorites();

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <h1 className="mb-6 text-2xl font-extrabold text-foreground">المفضلة</h1>

      {favorites.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-16 text-center"
        >
          <Heart className="mx-auto h-16 w-16 text-muted-foreground/30" />
          <p className="mt-4 text-lg font-bold text-muted-foreground">
            لا توجد أدوية محفوظة
          </p>
          <p className="mt-1 text-sm text-muted-foreground/70">
            ابحث عن دواء واضغط على القلب لحفظه هنا
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-2xl gradient-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-medical"
          >
            ابدأ البحث
          </Link>
        </motion.div>
      ) : (
        <div className="space-y-3">
          {favorites.map((drug, i) => (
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
    </div>
  );
}
