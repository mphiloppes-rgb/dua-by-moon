import { Search, X, Mic } from "lucide-react";
import { useRef, useState, useCallback, useEffect } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  loading?: boolean;
}

export function SearchBar({ value, onChange, onSubmit, loading }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const [speechSupported, setSpeechSupported] = useState(false);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || (window as unknown as { webkitSpeechRecognition: typeof window.SpeechRecognition }).webkitSpeechRecognition;
    setSpeechSupported(!!SpeechRecognition);
  }, []);

  const startListening = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || (window as unknown as { webkitSpeechRecognition: typeof window.SpeechRecognition }).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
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
    recognitionRef.current?.stop();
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
      <div className="relative flex items-center">
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="ابحث عن دواء بالاسم..."
          className="w-full rounded-2xl glass-strong py-4 pe-14 ps-28 text-base font-medium text-foreground placeholder:text-muted-foreground shadow-card transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring/30"
          dir="rtl"
        />
        {value && (
          <button
            type="button"
            onClick={() => {
              onChange("");
              inputRef.current?.focus();
            }}
            className="absolute start-20 rounded-lg p-1.5 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}

        {/* Voice button */}
        {speechSupported && (
          <button
            type="button"
            onClick={isListening ? stopListening : startListening}
            className={`absolute start-12 flex h-9 w-9 items-center justify-center rounded-xl transition-all ${
              isListening
                ? "bg-destructive text-destructive-foreground voice-recording"
                : "text-muted-foreground hover:text-primary hover:bg-primary/10"
            }`}
          >
            <Mic className="h-4 w-4" />
          </button>
        )}

        <button
          type="submit"
          disabled={!value.trim() || loading}
          className="absolute start-2 flex h-10 w-10 items-center justify-center rounded-xl gradient-primary text-primary-foreground shadow-medical transition-all hover:opacity-90 disabled:opacity-40"
        >
          {loading ? (
            <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
          ) : (
            <Search className="h-5 w-5" />
          )}
        </button>
      </div>
      {isListening && (
        <p className="mt-2 text-center text-sm font-semibold text-destructive animate-pulse">
          🎤 جاري الاستماع...
        </p>
      )}
    </form>
  );
}
