import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Pill, Star, Heart, Send, Code, Info } from "lucide-react";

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
    { icon: "💡", title: "معرفة البدائل المتاحة" },
    { icon: "❤️", title: "حفظ الأدوية المفضلة" },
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
        <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-3xl gradient-primary shadow-medical">
          <Pill className="h-12 w-12 text-primary-foreground" />
        </div>
        <h1 className="text-3xl font-extrabold text-foreground">دوا - Dua</h1>
        <p className="mt-1 text-base font-semibold text-primary">مساعدك الطبي الذكي</p>
        <span className="mt-2 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
          الاصدار 5.0.0
        </span>
      </motion.div>

      {/* About card */}
      <InfoCard
        icon={<Info className="h-5 w-5 text-primary" />}
        title="حول التطبيق"
        content='تطبيق "دوا" هو رفيقك الصحي المتكامل للبحث عن الأدوية، معرفة البدائل، وإدارة جدول أدويتك اليومي بكل سهولة وأمان.'
      />

      {/* Features card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-4 rounded-3xl bg-card p-5 shadow-card"
      >
        <div className="mb-3 flex items-center gap-3">
          <Star className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold text-foreground">المميزات الرئيسية</h2>
        </div>
        <div className="space-y-3">
          {features.map((f) => (
            <div key={f.title} className="flex items-center gap-3 rounded-xl bg-secondary/50 px-4 py-3">
              <span className="text-xl">{f.icon}</span>
              <span className="text-sm font-semibold text-foreground">{f.title}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Developer card */}
      <InfoCard
        icon={<Code className="h-5 w-5 text-primary" />}
        title="تطوير وتصميم"
        content="تم تطوير هذا التطبيق بحب لخدمة المجتمع الطبي والمرضى في مصر.

المطور: MOELSHAFEY"
      />

      {/* Contact */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-4 rounded-3xl bg-primary/5 p-5 border border-primary/10"
      >
        <div className="mb-3 flex items-center gap-3">
          <Send className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-bold text-foreground">تواصل مع المطور</h2>
        </div>
        <p className="mb-4 text-sm text-muted-foreground leading-relaxed">
          للاقتراحات أو الإبلاغ عن أي مشكلة تقنية، يمكنك التواصل مباشرة مع المطور عبر تليجرام
        </p>
        <a
          href="https://t.me/MO_SH_FY"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 rounded-2xl bg-[#0088cc] px-5 py-3 text-sm font-bold text-white shadow-lg transition-opacity hover:opacity-90"
        >
          <Send className="h-4 w-4" />
          مراسلة عبر تليجرام
        </a>
      </motion.div>
    </div>
  );
}

function InfoCard({ icon, title, content }: { icon: React.ReactNode; title: string; content: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
      className="mb-4 rounded-3xl bg-card p-5 shadow-card"
    >
      <div className="mb-3 flex items-center gap-3">
        {icon}
        <h2 className="text-lg font-bold text-foreground">{title}</h2>
      </div>
      <p className="whitespace-pre-wrap text-sm font-medium leading-relaxed text-muted-foreground">
        {content}
      </p>
    </motion.div>
  );
}
