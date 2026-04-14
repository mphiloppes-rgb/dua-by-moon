import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Star, Phone, Code, Info, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "عن التطبيق - معلومات الدواء" },
      { name: "description", content: "تطبيق معلومات الدواء - دليلك الشامل للبحث عن الأدوية والبدائل" },
    ],
  }),
  component: AboutPage,
});

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

function AboutPage() {
  const features = [
    { icon: "🔍", title: "بحث ذكي وشامل عن الأدوية" },
    { icon: "🎤", title: "بحث صوتي باللغة العربية" },
    { icon: "💡", title: "معرفة البدائل المتاحة" },
    { icon: "❤️", title: "حفظ الأدوية المفضلة" },
    { icon: "📤", title: "مشاركة بيانات الأدوية" },
    { icon: "🌙", title: "وضع ليلي أنيق" },
    { icon: "🌍", title: "دعم كامل للغة العربية" },
  ];

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="mx-auto max-w-2xl px-4 py-6"
    >
      {/* App logo & name */}
      <motion.div variants={fadeUp} className="mb-8 text-center">
        <div className="animate-glow-breathe inline-block mb-4">
          <img
            src="/logo-transparent.png"
            alt="معلومات الدواء"
            className="mx-auto h-28 w-28 object-contain"
          />
        </div>
        <h1 className="text-3xl font-black text-gradient">معلومات الدواء</h1>
        <p className="mt-1 text-base font-semibold text-primary">دليلك الشامل للبحث عن الأدوية</p>
        <span className="mt-3 inline-block rounded-full glass px-4 py-1.5 text-xs font-bold text-primary">
          الإصدار 5.0.0
        </span>
      </motion.div>

      {/* About card */}
      <motion.div variants={fadeUp}>
        <GlassCard
          icon={<Info className="h-5 w-5 text-primary" />}
          title="حول التطبيق"
        >
          <p className="whitespace-pre-wrap text-sm font-medium leading-relaxed text-muted-foreground">
            بوابتك لمعرفة كل ما يخص الأدوية، التركيب، الاستخدام، والبدائل. تم تصميمه لتسهيل البحث عن الأدوية بشكل سريع وآمن.
          </p>
        </GlassCard>
      </motion.div>

      {/* Features card */}
      <motion.div variants={fadeUp}>
        <GlassCard
          icon={<Star className="h-5 w-5 text-primary" />}
          title="المميزات الرئيسية"
        >
          <div className="space-y-2">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center gap-3 rounded-xl glass px-4 py-3 transition-all duration-300 hover:shadow-card"
              >
                <span className="text-xl">{f.icon}</span>
                <span className="text-sm font-semibold text-foreground">{f.title}</span>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      {/* Developer card */}
      <motion.div variants={fadeUp}>
        <GlassCard
          icon={<Code className="h-5 w-5 text-primary" />}
          title="المطور والمسؤول"
        >
          <p className="text-sm font-medium leading-relaxed text-muted-foreground mb-3">
            تم تصميم وتطوير الموقع بواسطة{" "}
            <span className="font-bold text-foreground">مينا فيلبس</span>
          </p>
          <p className="text-sm text-muted-foreground leading-relaxed">
            لو عايز أي فكرة برمجية تساعدك في أي حاجة، إذا كان موقع أو تطبيق أو برنامج، تواصل معي
          </p>
        </GlassCard>
      </motion.div>

      {/* Contact */}
      <motion.div
        variants={fadeUp}
        className="mb-4 overflow-hidden rounded-3xl gradient-promo p-6 text-white shadow-premium relative"
      >
        <div className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute -bottom-10 -right-10 h-40 w-40 rounded-full bg-white/5 blur-2xl" />

        <div className="relative">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
              <MessageCircle className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold">تواصل معنا</h2>
          </div>
          <p className="mb-5 text-sm text-white/75 leading-relaxed">
            للاقتراحات أو الإبلاغ عن أي مشكلة تقنية، أو لطلب تنفيذ فكرة برمجية
          </p>
          <div className="space-y-3">
            <a
              href="tel:01205669854"
              className="flex items-center justify-center gap-3 rounded-2xl bg-white/15 backdrop-blur-sm px-5 py-3 text-sm font-bold text-white border border-white/15 hover:bg-white/25 transition-all duration-300"
            >
              <Phone className="h-4 w-4" />
              01205669854
            </a>
            <a
              href="tel:01008317208"
              className="flex items-center justify-center gap-3 rounded-2xl bg-white/15 backdrop-blur-sm px-5 py-3 text-sm font-bold text-white border border-white/15 hover:bg-white/25 transition-all duration-300"
            >
              <Phone className="h-4 w-4" />
              01008317208
            </a>
          </div>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.p
        variants={fadeUp}
        className="mt-8 text-center text-xs font-medium text-muted-foreground/40"
      >
        © {new Date().getFullYear()} معلومات الدواء — تم الصنع والتطوير بواسطة مينا فيلبس
      </motion.p>
    </motion.div>
  );
}

function GlassCard({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="mb-4 rounded-3xl glass-strong p-5 shadow-card transition-all duration-300 hover:shadow-premium">
      <div className="mb-3 flex items-center gap-3">
        {icon}
        <h2 className="text-lg font-bold text-foreground">{title}</h2>
      </div>
      {children}
    </div>
  );
}
