import { Search, X, Mic } from "lucide-react";
import { useRef, useState, useCallback, useEffect } from "react";
import { motion } from "framer-motion";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading?: boolean;
}

export function SearchBar({ value, onChange, onSubmit, loading }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<unknown>(null);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setSpeechSupported(!!SR);
  }, []);

  const startListening = useCallback(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;

    const recognition = new SR();
    recognition.lang = "ar-EG";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const transcript = event.results[0][0].transcript;
      onChange(transcript);
      setIsListening(false);
      setTimeout(() => onSubmit(), 300);
    };

    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  }, [onChange, onSubmit]);

  const stopListening = useCallback(() => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (recognitionRef.current as any)?.stop();
    setIsListening(false);
  }, []);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className="relative"
    >
      <motion.div
        animate={focused ? { scale: 1.02 } : { scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        className={`relative flex items-center rounded-2xl glass-strong shadow-card transition-all duration-500 ${
          focused ? "shadow-glow ring-2 ring-primary/20" : ""
        }`}
      >
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="ابحث عن دواء، مادة فعالة، أو عرض..."
          className="w-full bg-transparent rounded-2xl py-4 pe-14 ps-28 text-base font-medium text-foreground placeholder:text-muted-foreground/60 transition-all focus:outline-none"
          dir="rtl"
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange("");
              inputRef.current?.focus();
            }}
            className="absolute start-20 rounded-lg p-1.5 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        {/* Voice button */}
        {speechSupported && (
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={isListening ? stopListening : startListening}
            className={`absolute start-12 flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 ${
              isListening
                ? "bg-destructive text-destructive-foreground voice-recording"
                : "text-muted-foreground hover:text-primary hover:bg-primary/10"
            }`}
          >
            <Mic className="h-4 w-4" />
          </motion.button>
        )}

        <motion.button
          type="submit"
          disabled={!value.trim() || loading}
          whileTap={{ scale: 0.9 }}
          className="absolute start-2 flex h-10 w-10 items-center justify-center rounded-xl gradient-primary text-primary-foreground shadow-medical transition-all duration-300 hover:opacity-90 disabled:opacity-40"
        >
          {loading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
          ) : (
            <Search className="h-5 w-5" />
          )}
        </motion.button>
      </motion.div>
      {isListening && (
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 text-center text-sm font-semibold text-destructive"
        >
          <span className="animate-pulse">🎤 جاري الاستماع...</span>
        </motion.p>
      )}
    </form>
  );
}
