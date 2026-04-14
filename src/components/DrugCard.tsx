import type { Drug } from "@/lib/api";
import { Heart } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";

interface DrugCardProps {
  drug: Drug;
  index?: number;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export function DrugCard({ drug, index = 0, isFavorite, onToggleFavorite }: DrugCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
    >
      <Link
        to="/drug/$drugId"
        params={{ drugId: drug.id }}
        search={{ name: drug.name, price: drug.price, image: drug.image }}
        className="group block rounded-2xl bg-card p-4 shadow-card transition-all hover:shadow-medical hover:-translate-y-0.5"
      >
        <div className="flex gap-4">
          {/* Drug image */}
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-secondary">
            {drug.image && drug.image.includes("http") ? (
              <img
                src={drug.image}
                alt={drug.name}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="text-3xl">💊</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-1 flex-col justify-center gap-1">
            <h3 className="text-base font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
              {drug.name}
            </h3>
            <p className="text-lg font-extrabold text-primary">
              {drug.price} <span className="text-xs font-semibold text-muted-foreground">جنيه</span>
            </p>
          </div>

          {/* Favorite button */}
          {onToggleFavorite && (
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onToggleFavorite();
              }}
              className="self-start rounded-xl p-2 transition-colors hover:bg-secondary"
            >
              <Heart
                className={`h-5 w-5 transition-colors ${
                  isFavorite ? "fill-destructive text-destructive" : "text-muted-foreground"
                }`}
              />
            </button>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
