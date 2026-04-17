import { useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Upload, X, Sparkles, Loader2, CheckCircle2 } from "lucide-react";
import { scanDrugImage } from "@/lib/ai-scan.functions";

interface DrugScannerProps {
  onIdentified: (searchQuery: string) => void;
  onClose: () => void;
}

interface ScanResult {
  drugName: string;
  activeIngredient: string;
  brand: string;
  searchQuery: string;
  confidence: "high" | "medium" | "low";
  rawText: string;
  notes: string;
}

async function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function compressImage(file: File, maxDim = 1024, quality = 0.8): Promise<string> {
  const dataUrl = await fileToBase64(file);
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        const ratio = Math.min(maxDim / width, maxDim / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(dataUrl);
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL("image/jpeg", quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export function DrugScanner({ onIdentified, onClose }: DrugScannerProps) {
  const cameraRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ScanResult | null>(null);

  const handleFile = useCallback(async (file: File) => {
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      const base64 = await compressImage(file);
      setPreview(base64);
      const scanResult = await scanDrugImage({ data: { imageBase64: base64 } });
      setResult(scanResult);
    } catch (e) {
      setError(e instanceof Error ? e.message : "حدث خطأ غير متوقع");
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = () => {
    setPreview(null);
    setResult(null);
    setError(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] flex items-end md:items-center justify-center bg-black/60 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 60, opacity: 0, scale: 0.95 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 60, opacity: 0, scale: 0.95 }}
        transition={{ type: "spring", stiffness: 280, damping: 28 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl glass-strong shadow-premium overflow-hidden"
      >
        {/* Header */}
        <div className="gradient-primary px-5 py-4 flex items-center justify-between text-white">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">تعرف على الدواء بالصورة</h3>
              <p className="text-[11px] text-white/80">مدعوم بالذكاء الاصطناعي</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          {/* Preview */}
          <AnimatePresence mode="wait">
            {preview && (
              <motion.div
                key="preview"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-4 relative rounded-2xl overflow-hidden border border-border"
              >
                <img src={preview} alt="معاينة" className="w-full h-48 object-cover" />
                {loading && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                    <div className="flex flex-col items-center gap-3 text-white">
                      <div className="relative">
                        <Loader2 className="h-10 w-10 animate-spin" />
                        <Sparkles className="h-5 w-5 absolute inset-0 m-auto animate-pulse" />
                      </div>
                      <p className="text-sm font-bold">جاري قراءة الدواء...</p>
                    </div>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result */}
          <AnimatePresence>
            {result && !loading && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-4 rounded-2xl bg-primary/5 border border-primary/20 p-4 space-y-2"
              >
                <div className="flex items-center gap-2 text-primary">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="font-bold text-sm">تم التعرف على الدواء</span>
                </div>
                <div className="space-y-1.5 text-sm">
                  <div>
                    <span className="text-muted-foreground text-xs">الاسم: </span>
                    <span className="font-bold text-foreground">{result.drugName}</span>
                  </div>
                  {result.activeIngredient && (
                    <div>
                      <span className="text-muted-foreground text-xs">المادة الفعالة: </span>
                      <span className="font-semibold text-foreground">{result.activeIngredient}</span>
                    </div>
                  )}
                  {result.brand && (
                    <div>
                      <span className="text-muted-foreground text-xs">الشركة: </span>
                      <span className="text-foreground">{result.brand}</span>
                    </div>
                  )}
                </div>
                <button
                  onClick={() => {
                    onIdentified(result.searchQuery || result.drugName);
                    onClose();
                  }}
                  className="w-full mt-2 rounded-xl gradient-primary py-3 text-sm font-bold text-primary-foreground shadow-medical"
                >
                  ابحث في قاعدة البيانات
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Error */}
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-4 rounded-2xl bg-destructive/10 border border-destructive/20 p-3 text-sm text-destructive font-semibold"
            >
              {error}
            </motion.div>
          )}

          {/* Actions */}
          {!result && !loading && (
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => cameraRef.current?.click()}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl gradient-primary p-5 text-primary-foreground shadow-medical hover:opacity-95 transition-opacity"
              >
                <Camera className="h-7 w-7" />
                <span className="text-sm font-bold">التقط صورة</span>
              </button>
              <button
                onClick={() => fileRef.current?.click()}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl glass border-2 border-dashed border-primary/30 p-5 text-foreground hover:bg-primary/5 transition-colors"
              >
                <Upload className="h-7 w-7 text-primary" />
                <span className="text-sm font-bold">من المعرض</span>
              </button>
            </div>
          )}

          {(preview && !loading) && (
            <button
              onClick={reset}
              className="w-full mt-3 rounded-xl py-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
            >
              صورة جديدة
            </button>
          )}

          <p className="mt-4 text-[11px] text-center text-muted-foreground/70 leading-relaxed">
            صور العلبة أو الشريط بشكل واضح وسيتم التعرف على الدواء تلقائيا
          </p>
        </div>

        {/* Hidden inputs */}
        <input
          ref={cameraRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
            e.target.value = "";
          }}
        />
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) handleFile(f);
            e.target.value = "";
          }}
        />
      </motion.div>
    </motion.div>
  );
}
