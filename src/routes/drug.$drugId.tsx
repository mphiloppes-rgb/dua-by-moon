import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { getDrugInfo } from "@/lib/api";
import { useFavorites } from "@/hooks/use-favorites";
import { shareDrug } from "@/lib/share";
import { motion } from "framer-motion";
import { Heart, ArrowRight, Pill, Loader2, Share2, ShieldAlert } from "lucide-react";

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
  head: () => ({
    meta: [
      { title: "تفاصيل الدواء - دواك | Dawak" },
      { name: "description", content: "معلومات وسعر الدواء من دواك. صحتك ليها ميعاد… دواك في ميعاده." },
      { property: "og:title", content: "تفاصيل الدواء - دواك | Dawak" },
      { property: "og:description", content: "راجع المعلومات المتاحة عن الدواء قبل الاستخدام، واستشر الطبيب أو الصيدلي." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="mx-auto max-w-2xl px-4 py-6"
    >
      <motion.button
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        onClick={() => window.history.back()}
        className="mb-4 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-muted-foreground transition-all duration-300 hover:bg-secondary/50 hover:text-foreground"
      >
        <ArrowRight className="h-4 w-4" />
        رجوع
      </motion.button>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="overflow-hidden rounded-3xl glass-strong shadow-premium">
          <div className="relative aspect-[4/3] bg-secondary/20">
            {drug.image && drug.image.includes("http") ? (
              <motion.img
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6 }}
                src={drug.image}
                alt={drug.name}
                className="h-full w-full object-contain p-4"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <Pill className="h-24 w-24 text-primary/15" />
              </div>
            )}
          </div>

          <div className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h1 className="text-xl font-extrabold text-foreground">{drug.name}</h1>
                <p className="mt-2 text-2xl font-black text-gradient">
                  {drug.price}{" "}
                  <span className="text-sm font-semibold text-muted-foreground" style={{ WebkitTextFillColor: "unset" }}>جنيه</span>
                </p>
              </div>
              <div className="flex gap-2">
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={() => shareDrug(drug)}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl glass transition-all duration-300 hover:bg-primary/10"
                >
                  <Share2 className="h-5 w-5 text-primary" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={() => toggleFavorite(drug)}
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-300 ${
                    fav ? "bg-destructive/10" : "glass hover:bg-secondary/50"
                  }`}
                >
                  <Heart
                    className={`h-6 w-6 transition-all duration-300 ${
                      fav ? "fill-destructive text-destructive" : "text-muted-foreground"
                    }`}
                  />
                </motion.button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-3xl border border-destructive/20 bg-destructive/5 p-4">
          <h2 className="flex items-center gap-2 font-extrabold text-destructive"><ShieldAlert className="h-5 w-5"/>تنويه طبي مهم</h2>
          <p className="mt-2 text-sm leading-6 text-foreground">المعلومات المعروضة للتوعية فقط وليست تشخيصاً أو وصفة علاجية. لا تبدأ الدواء أو تغيّر الجرعة أو مواعيد الاستخدام دون مراجعة طبيبك أو الصيدلي.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.45 }}
          className="mt-4 rounded-3xl glass-strong p-5 shadow-card"
        >
          <h2 className="mb-3 text-lg font-bold text-foreground">الاستخدام والمعلومات المتاحة</h2>
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : cleanInfo ? (
            <p className="whitespace-pre-wrap text-sm font-medium leading-relaxed text-muted-foreground">
              {cleanInfo}
            </p>
          ) : (
            <p className="py-4 text-center text-sm text-muted-foreground/50">
              لا تتوفر تفاصيل موثوقة عن الجرعة أو التردد أو الآثار الجانبية هنا. يرجى مراجعة النشرة الداخلية والطبيب أو الصيدلي.
            </p>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
