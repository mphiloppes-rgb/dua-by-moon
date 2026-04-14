import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Pill, Star, Heart, Phone, Code, Info } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "عن التطبيق - دوا" },
      { name: "description", content: "تطبيق دوا - مساعدك الطبي الذكي للبحث عن الأدوية والبدائل" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const features = [
    { icon: "🔍", title: "بحث ذكي وشامل عن الأدوية" },
    { icon: "🎤", title: "بحث صوتي باللغة العربية" },
    { icon: "💡", title: "معرفة البدائل المتاحة" },
    { icon: "❤️", title: "حفظ الأدوية المفضلة" },
    { icon: "📤", title: "مشاركة بيانات الأدوية" },
    { icon: "🌍", title: "دعم كامل للغة العربية" },
  ];

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      {/* App logo & name */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-3xl gradient-primary shadow-glow">
          <Pill className="h-12 w-12 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-extrabold text-gradient">دوا - Dua</h1>
        <p className="mt-1 text-base font-semibold text-primary">مساعدك الطبي الذكي</p>
        <span className="mt-2 inline-block rounded-full glass px-3 py-1 text-xs font-bold text-primary">
          الاصدار 5.0.0
        </span>
      </motion.div>

      {/* About card */}
      <GlassCard
        icon={<Info className="h-5 w-5 text-primary" />}
        title="حول التطبيق"
        delay={0.05}
      >
        <p className="whitespace-pre-wrap text-sm font-medium leading-relaxed text-muted-foreground">
          تطبيق "دوا" هو رفيقك الصحي المتكامل للبحث عن الأدوية، معرفة البدائل، وإدارة جدول أدويتك اليومي بكل سهولة وأمان.
        </p>
      </GlassCard>

      {/* Features card */}
      <GlassCard
        icon={<Star className="h-5 w-5 text-primary" />}
        title="المميزات الرئيسية"
        delay={0.1}
      >
        <div className="space-y-3">
          {features.map((f) => (
            <div key={f.title} className="flex items-center gap-3 rounded-xl glass px-4 py-3">
              <span className="text-xl">{f.icon}</span>
              <span className="text-sm font-semibold text-foreground">{f.title}</span>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Developer card */}
      <GlassCard
        icon={<Code className="h-5 w-5 text-primary" />}
        title="تصميم وتطوير"
        delay={0.2}
      >
        <p className="text-sm font-medium leading-relaxed text-muted-foreground">
          تم تصميم وتطوير الموقع بواسطة{" "}
          <span className="font-bold text-foreground">مينا فيلبس</span>
        </p>
      </GlassCard>

      {/* Contact */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-4 rounded-3xl glass-strong p-5 border border-primary/10"
      >
        <div className="mb-4 flex items-center gap-3">
          <Phone className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold text-foreground">تواصل معنا</h2>
        </div>
        <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
          للاقتراحات أو الإبلاغ عن أي مشكلة تقنية، يمكنك التواصل مباشرة
        </p>
        <div className="space-y-3">
          <a
            href="tel:01205669854"
            className="flex items-center justify-center gap-3 rounded-2xl gradient-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-medical transition-opacity hover:opacity-90"
          >
            <Phone className="h-4 w-4" />
            01205669854
          </a>
          <a
            href="tel:01008317208"
            className="flex items-center justify-center gap-3 rounded-2xl glass border border-primary/20 px-5 py-3 text-sm font-bold text-primary transition-all hover:bg-primary/5"
          >
            <Phone className="h-4 w-4" />
            01008317208
          </a>
        </div>
      </motion.div>

      {/* Footer credit */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-8 text-center text-xs font-medium text-muted-foreground/60"
      >
        © {new Date().getFullYear()} دوا — تم التصميم والتطوير بواسطة مينا فيلبس
      </motion.p>
    </div>
  );
}

function GlassCard({ icon, title, children, delay = 0 }: { icon: React.ReactNode; title: string; children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="mb-4 rounded-3xl glass-strong p-5 shadow-card"
    >
      <div className="mb-3 flex items-center gap-3">
        {icon}
        <h2 className="text-lg font-bold text-foreground">{title}</h2>
      </div>
      {children}
    </motion.div>
  );
}
