import type { Drug } from "@/lib/api";
import { Heart, Share2 } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { shareDrug } from "@/lib/share";

interface DrugCardProps {
  drug: Drug;
  index?: number;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export function DrugCard({ drug, index = 0, isFavorite, onToggleFavorite }: DrugCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.06,
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        to="/drug/$drugId"
        params={{ drugId: drug.id }}
        search={{ name: drug.name, price: drug.price, image: drug.image }}
        className="group block rounded-2xl glass p-4 shadow-card transition-all duration-300 hover:shadow-premium hover:-translate-y-1 active:scale-[0.98]"
      >
        <div className="flex gap-4">
          {/* Drug image */}
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-secondary/40">
            {drug.image && drug.image.includes("http") ? (
              <img
                src={drug.image}
                alt={drug.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center">
                <span className="text-3xl">💊</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-1 flex-col justify-center gap-1.5">
            <h3 className="text-base font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors duration-300">
              {drug.name}
            </h3>
            <p className="text-lg font-extrabold text-gradient">
              {drug.price}{" "}
              <span
                className="text-xs font-semibold text-muted-foreground"
                style={{ WebkitTextFillColor: "unset" }}
              >
                جنيه
              </span>
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-1.5 self-start">
            {onToggleFavorite && (
              <motion.button
                whileTap={{ scale: 0.8 }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onToggleFavorite();
                }}
                className="rounded-xl p-2 transition-colors duration-300 hover:bg-secondary/50"
              >
                <Heart
                  className={`h-5 w-5 transition-all duration-300 ${
                    isFavorite
                      ? "fill-destructive text-destructive scale-110"
                      : "text-muted-foreground"
                  }`}
                />
              </motion.button>
            )}
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                shareDrug(drug);
              }}
              className="rounded-xl p-2 transition-colors duration-300 hover:bg-secondary/50 text-muted-foreground hover:text-primary"
            >
              <Share2 className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
