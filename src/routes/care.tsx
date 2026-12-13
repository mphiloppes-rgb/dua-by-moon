import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Building2, ClipboardList, HeartHandshake, Pill, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/care")({
  head: () => ({ meta: [{ title: "رعاية الصيدليات والاشتراكات | دواك" }] }),
  component: CarePage,
});

function CarePage() {
  const [submitted, setSubmitted] = useState(false);
  return <main dir="rtl" className="mx-auto max-w-3xl px-4 py-8 pb-28">
    <header className="rounded-[2rem] gradient-primary p-6 text-primary-foreground shadow-premium">
      <div className="flex items-center gap-3"><HeartHandshake className="h-9 w-9"/><div><p className="text-sm opacity-80">رعاية دواك</p><h1 className="text-2xl font-black">صيدليتك ودواؤك في مكان واحد</h1></div></div>
      <p className="mt-3 leading-7 opacity-90">تابع تفاصيل الصيدلية المرتبطة بأدويتك، واستفسر عن خيارات الرعاية والاشتراك.</p>
    </header>
    <section className="mt-5 rounded-3xl glass-strong p-5 shadow-card">
      <h2 className="flex items-center gap-2 text-lg font-extrabold"><Building2 className="h-5 w-5 text-primary"/>الصيدلية المرتبطة بالدواء</h2>
      <div className="mt-4 rounded-2xl border border-border bg-background/60 p-4 text-sm leading-7 text-muted-foreground">لا توجد بيانات صيدلية مرتبطة بجدول جرعاتك حاليًا. عند توفر بيانات الصيدلية، ستظهر هنا بجانب الدواء والسعر ووسيلة التواصل.</div>
      <Link to="/schedule" className="mt-4 inline-flex items-center gap-2 rounded-xl gradient-primary px-4 py-3 text-sm font-bold text-primary-foreground"><Pill className="h-4 w-4"/>اذهب إلى جدول الجرعات</Link>
    </section>
    <section className="mt-5 rounded-3xl glass-strong p-5 shadow-card">
      <h2 className="flex items-center gap-2 text-lg font-extrabold"><ShieldCheck className="h-5 w-5 text-primary"/>خطط الاشتراك والرعاية</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">تفاصيل الخطط والأسعار غير متاحة بعد، لذلك لن نعرض أسعارًا أو مزايا غير مؤكدة.</p>
      {submitted ? <div role="status" className="mt-4 rounded-2xl bg-primary/10 p-4 text-sm font-bold">تم تسجيل اهتمامك على هذا الجهاز. لا يتم إرسال الطلب أو حفظه في حساب حتى الآن.</div> : <button onClick={() => setSubmitted(true)} className="mt-4 w-full rounded-xl gradient-primary py-3 font-bold text-primary-foreground"><ClipboardList className="me-2 inline h-4 w-4"/>سجّل اهتمامي بالخطة</button>}
    </section>
    <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">هذه الشاشة تعريفية فقط؛ لا تتضمن حجزًا أو شراءً أو تواصلًا فعليًا مع صيدلية.</p>
  </main>;
}