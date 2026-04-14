import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { getDrugInfo } from "@/lib/api";
import { useFavorites } from "@/hooks/use-favorites";
import { motion } from "framer-motion";
import { Heart, ArrowRight, Pill, Loader2 } from "lucide-react";

type DrugSearch = {
  name?: string;
  price?: string;
  image?: string;
};

export const Route = createFileRoute("/drug/$drugId")({
  component: DrugDetailsPage,
  validateSearch: (search: Record<string, unknown>): DrugSearch => ({
    name: search.name as string | undefined,
    price: search.price as string | undefined,
    image: search.image as string | undefined,
  }),
  head: ({ search }) => ({
    meta: [
      { title: `${(search as DrugSearch).name || "تفاصيل الدواء"} - دوا` },
      { name: "description", content: `معلومات وسعر ${(search as DrugSearch).name || "الدواء"}` },
    ],
  }),
});

function DrugDetailsPage() {
  const { drugId } = Route.useParams();
  const search = Route.useSearch() as DrugSearch;
  const { isFavorite, toggleFavorite } = useFavorites();
  const [info, setInfo] = useState("");
  const [loading, setLoading] = useState(true);

  const drug = {
    id: drugId,
    name: search.name || "",
    price: search.price || "0",
    image: search.image || "",
  };

  const fav = isFavorite(drugId);

  useEffect(() => {
    getDrugInfo(drugId).then((data) => {
      setInfo(data);
      setLoading(false);
    });
  }, [drugId]);

  // Strip HTML from info
  const cleanInfo = info
    .replace(/<style[^>]*>.*?<\/style>/gis, "")
    .replace(/<script[^>]*>.*?<\/script>/gis, "")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      {/* Back button */}
      <button
        onClick={() => window.history.back()}
        className="mb-4 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
      >
        <ArrowRight className="h-4 w-4" />
        رجوع
      </button>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Drug image */}
        <div className="overflow-hidden rounded-3xl bg-card shadow-card">
          <div className="relative aspect-[4/3] bg-secondary">
            {drug.image && drug.image.includes("http") ? (
              <img
                src={drug.image}
                alt={drug.name}
                className="h-full w-full object-contain p-4"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Pill className="h-24 w-24 text-primary/20" />
              </div>
            )}
          </div>

          {/* Header info */}
          <div className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h1 className="text-xl font-extrabold text-foreground">{drug.name}</h1>
                <p className="mt-2 text-2xl font-black text-primary">
                  {drug.price} <span className="text-sm font-semibold text-muted-foreground">جنيه</span>
                </p>
              </div>
              <button
                onClick={() => toggleFavorite(drug)}
                className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all ${
                  fav
                    ? "bg-destructive/10"
                    : "bg-secondary hover:bg-secondary/80"
                }`}
              >
                <Heart
                  className={`h-6 w-6 transition-colors ${
                    fav ? "fill-destructive text-destructive" : "text-muted-foreground"
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Drug info */}
        <div className="mt-4 rounded-3xl bg-card p-5 shadow-card">
          <h2 className="mb-3 text-lg font-bold text-foreground">معلومات الدواء</h2>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : cleanInfo ? (
            <p className="whitespace-pre-wrap text-sm font-medium leading-relaxed text-muted-foreground">
              {cleanInfo}
            </p>
          ) : (
            <p className="py-4 text-center text-sm text-muted-foreground/60">
              لا تتوفر معلومات إضافية
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}
