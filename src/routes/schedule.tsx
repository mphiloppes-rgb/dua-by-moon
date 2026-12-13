import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AlarmClock, Bell, BellRing, Check, Clock3, Download, Pause, Play, Plus, Trash2, Volume2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

type Dose = { id: string; medicine: string; time: string; meal: string; enabled: boolean; takenOn?: string };
const initialDoses: Dose[] = [];

export const Route = createFileRoute("/schedule")({
  head: () => ({ meta: [
    { title: "جدول جرعاتي | دواك" },
    { name: "description", content: "نظّم مواعيد أدويتك وفعّل تنبيهات الجرعات اليومية مع دواك." },
    { property: "og:title", content: "جدول جرعاتي | دواك" },
    { property: "og:description", content: "نظّم مواعيد أدويتك وفعّل تنبيهات الجرعات اليومية مع دواك." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: SchedulePage,
});

function SchedulePage() {
  const [doses, setDoses] = useState<Dose[]>(initialDoses);
  const [name, setName] = useState("");
  const [medicine, setMedicine] = useState("");
  const [time, setTime] = useState("08:00");
  const [meal, setMeal] = useState("بعد الأكل");
  const [notice, setNotice] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [userId, setUserId] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    const clock = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(clock);
  }, []);

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data }) => { if (active) { setUserId(data.user?.id ?? null); setLoaded(true); } });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => setUserId(session?.user.id ?? null));
    return () => { active = false; subscription.unsubscribe(); };
  }, []);

  useEffect(() => {
    if (!userId) { setDoses([]); return; }
    let active = true;
    void supabase.from("dose_schedules").select("id, medicine, dose_time, meal, reminder_name, enabled").eq("user_id", userId).order("dose_time").then(({ data, error }) => {
      if (!active) return;
      if (error) setNotice("تعذر تحميل جدول الجرعات. حاول مرة أخرى.");
      else { setDoses((data ?? []).map((row) => ({ id: row.id, medicine: row.medicine, time: row.dose_time.slice(0, 5), meal: row.meal, enabled: row.enabled }))); if (data?.[0]?.reminder_name) setName(data[0].reminder_name); }
    });
    return () => { active = false; };
  }, [userId]);

  useEffect(() => {
    const fired = new Set<string>();
    const check = () => {
      const now = new Date();
      doses.filter((d) => d.enabled).forEach((dose) => {
        const [hour, minute] = dose.time.split(":").map(Number);
        const due = new Date(now); due.setHours(hour ?? 0, minute ?? 0, 0, 0);
        const minsLate = Math.floor((now.getTime() - due.getTime()) / 60000);
        const dueIn = Math.ceil((due.getTime() - now.getTime()) / 60000);
        const isPreAlert = dueIn >= 4 && dueIn <= 5;
        const isMissed = minsLate >= 15 && minsLate <= 16;
        if (!isPreAlert && !isMissed) return;
        const kind = isMissed ? "missed" : "soon";
        const stamp = `${now.toDateString()}-${dose.id}-${kind}`;
        if (fired.has(stamp)) return;
        fired.add(stamp);
        const spoken = isMissed
          ? `${name ? `يا ${name}، ` : ""}فات ميعاد جرعة ${dose.medicine}. لو لسه ماخدتهاش، راجع تعليمات طبيبك.`
          : `${name ? `يا ${name}، ` : ""}فاضل خمس دقايق على ميعاد دواء ${dose.medicine} ${dose.meal}`;
        if (soundEnabled && "speechSynthesis" in window) {
          const utterance = new SpeechSynthesisUtterance(spoken);
          utterance.lang = "ar-EG"; utterance.rate = 0.88; window.speechSynthesis.speak(utterance);
        }
        if ("Notification" in window && Notification.permission === "granted") new Notification(isMissed ? "تذكير بجرعة فائتة" : "تذكير قبل الجرعة", { body: spoken, icon: "/dawak-icon.png" });
        setNotice(spoken);
      });
    };
    const timer = window.setInterval(check, 15000);
    return () => window.clearInterval(timer);
  }, [doses, name, soundEnabled]);

  const addDose = () => {
    if (!medicine.trim() || !userId) return;
    void supabase.from("dose_schedules").insert({ user_id: userId, medicine: medicine.trim(), dose_time: `${time}:00`, meal, reminder_name: name }).select("id").single().then(({ data, error }) => {
      if (error) { setNotice("تعذر حفظ الجرعة. حاول مرة أخرى."); return; }
      if (data) setDoses((items) => [...items, { id: data.id, medicine: medicine.trim(), time, meal, enabled: true }].sort((a, b) => a.time.localeCompare(b.time)));
    });
    setMedicine("");
  };
  const signIn = async (register: boolean) => {
    const result = register ? await supabase.auth.signUp({ email, password }) : await supabase.auth.signInWithPassword({ email, password });
    if (result.error) setNotice(result.error.message);
    else if (register && !result.data.session) setNotice("راجع بريدك لتأكيد الحساب، ثم سجّل الدخول.");
    else setNotice("تم تسجيل الدخول.");
  };
  const setDoseEnabled = (dose: Dose) => {
    const enabled = !dose.enabled;
    setDoses((items) => items.map((item) => item.id === dose.id ? { ...item, enabled } : item));
    void supabase.from("dose_schedules").update({ enabled }).eq("id", dose.id).then(({ error }) => { if (error) setNotice("تعذر تحديث التذكير في قاعدة البيانات."); });
  };
  const deleteDose = (dose: Dose) => {
    setDoses((items) => items.filter((item) => item.id !== dose.id));
    void supabase.from("dose_schedules").delete().eq("id", dose.id).then(({ error }) => { if (error) setNotice("تعذر حذف الجرعة من قاعدة البيانات."); });
  };
  const askNotifications = async () => {
    if (!("Notification" in window)) { setNotice("هذا المتصفح لا يدعم إشعارات الويب."); return; }
    const permission = await Notification.requestPermission();
    setNotice(permission === "granted" ? "تم تفعيل الإشعارات. اترك دواك مفتوحاً لضمان التنبيه." : "لم يتم السماح بالإشعارات.");
  };
  const previewVoice = () => {
    if (!("speechSynthesis" in window)) { setNotice("الصوت غير مدعوم في هذا المتصفح."); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(`${name ? `يا ${name}، ` : ""}خد بالك، ده ميعاد الدواء`);
    utterance.lang = "ar-EG"; utterance.rate = 0.88; window.speechSynthesis.speak(utterance);
  };
  const todayKey = now.toLocaleDateString("en-CA");
  const missed = doses.filter((dose) => {
    if (!dose.enabled || dose.takenOn === todayKey) return false;
    const [hour, minute] = dose.time.split(":").map(Number);
    const due = new Date(now); due.setHours(hour ?? 0, minute ?? 0, 0, 0);
    return now.getTime() - due.getTime() >= 15 * 60000;
  });

  return <div className="mx-auto max-w-2xl px-4 py-6" dir="rtl">
    <header className="mb-6 rounded-[2rem] gradient-primary p-6 text-primary-foreground shadow-premium">
      <div className="flex items-center gap-3"><AlarmClock className="h-8 w-8"/><div><p className="text-sm opacity-80">روتينك الصحي</p><h1 className="text-2xl font-black">جدول جرعاتي</h1></div></div>
      <p className="mt-3 text-sm leading-6 opacity-90">أضف مواعيد أدويتك لمتابعتها هنا. تنبيهات المتصفح لا تعمل بشكل مضمون عند إغلاق الصفحة أو التطبيق.</p>
    </header>

    {!userId && <section className="mb-5 rounded-3xl glass-strong p-5 shadow-card">
      <h2 className="mb-2 text-lg font-extrabold">سجّل الدخول لحفظ جدولك</h2><p className="mb-3 text-sm text-muted-foreground">جرعاتك محفوظة في حسابك ويمكن فتحها من أجهزتك بعد تسجيل الدخول.</p>
      <label className="mb-3 block text-sm font-bold">البريد الإلكتروني<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-border bg-background/70 px-4 py-3" /></label>
      <label className="mb-3 block text-sm font-bold">كلمة المرور<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-border bg-background/70 px-4 py-3" /></label>
      <div className="grid grid-cols-2 gap-2"><button onClick={() => void signIn(false)} className="rounded-xl gradient-primary py-3 font-bold text-primary-foreground">دخول</button><button onClick={() => void signIn(true)} className="rounded-xl glass py-3 font-bold">إنشاء حساب</button></div>
    </section>}
    {userId && <div className="mb-4 flex items-center justify-between rounded-xl glass px-4 py-3 text-sm"><span>الجدول محفوظ في حسابك</span><button onClick={() => void supabase.auth.signOut()} className="text-primary underline">تسجيل الخروج</button></div>}

    {notice && <div role="status" className="mb-4 rounded-2xl border border-primary/20 bg-primary/10 p-4 text-sm font-bold text-foreground">{notice}<button className="ms-3 text-primary underline" onClick={() => setNotice("")}>حسناً</button></div>}

    {missed.length > 0 && <section className="mb-5 rounded-3xl border border-destructive/25 bg-destructive/5 p-5 shadow-card" aria-live="polite">
      <h2 className="flex items-center gap-2 text-lg font-extrabold text-destructive"><BellRing className="h-5 w-5"/>جرعات فات موعدها</h2>
      <p className="mt-1 text-sm text-muted-foreground">لو لم تأخذ الجرعة، اتبع تعليمات طبيبك أو الصيدلي؛ لا تضاعف الجرعة لتعويضها.</p>
      <div className="mt-3 space-y-3">{missed.map((dose) => <article key={dose.id} className="rounded-2xl bg-background/70 p-4">
        <p className="font-extrabold">{dose.medicine}<span className="ms-2 text-xs font-medium text-muted-foreground">موعدها {dose.time}</span></p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button onClick={() => setDoses((items) => items.map((item) => item.id === dose.id ? { ...item, takenOn: todayKey } : item))} className="rounded-xl bg-primary/10 px-3 py-2 text-sm font-bold text-primary">تم أخذها</button>
          <button onClick={() => { const [h, m] = dose.time.split(":").map(Number); const next = new Date(now); next.setHours(h ?? 0, m ?? 0, 0, 0); next.setMinutes(next.getMinutes() + 15); setDoses((items) => items.map((item) => item.id === dose.id ? { ...item, time: `${String(next.getHours()).padStart(2, "0")}:${String(next.getMinutes()).padStart(2, "0")}`, takenOn: undefined } : item)); setNotice(`تم تأجيل ${dose.medicine} ١٥ دقيقة في جدول اليوم.`); }} className="rounded-xl glass px-3 py-2 text-sm font-bold">تأجيل ١٥ دقيقة</button>
        </div>
      </article>)}</div>
    </section>}

    {userId && <section className="mb-5 rounded-3xl glass-strong p-5 shadow-card">
      <h2 className="mb-4 text-lg font-extrabold">إضافة دواء للجدول</h2>
      <label className="mb-3 block text-sm font-bold">اسمك للتنبيه الصوتي<input value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: مينا" className="mt-2 w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-foreground" /></label>
      <label className="mb-3 block text-sm font-bold">اسم الدواء<input value={medicine} onChange={(e) => setMedicine(e.target.value)} placeholder="اكتب اسم الدواء" className="mt-2 w-full rounded-xl border border-border bg-background/70 px-4 py-3 text-foreground" /></label>
      <div className="mb-4 grid grid-cols-2 gap-3">
        <label className="text-sm font-bold">الوقت<input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="mt-2 w-full rounded-xl border border-border bg-background/70 px-3 py-3 text-foreground" /></label>
        <label className="text-sm font-bold">بالنسبة للأكل<select value={meal} onChange={(e) => setMeal(e.target.value)} className="mt-2 w-full rounded-xl border border-border bg-background/70 px-3 py-3 text-foreground"><option>بعد الأكل</option><option>قبل الأكل</option><option>مع الأكل</option><option>بدون ارتباط بالأكل</option></select></label>
      </div>
      <button onClick={addDose} className="w-full rounded-xl gradient-primary py-3 font-extrabold text-primary-foreground"><Plus className="me-2 inline h-4 w-4"/>إضافة للجدول</button>
    </section>}

    <section className="mb-5 rounded-3xl glass-strong p-5 shadow-card">
      <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold"><Volume2 className="h-5 w-5 text-primary"/>الصوت والتنبيهات</h2>
      <div className="flex flex-wrap gap-2">
        <button onClick={() => setSoundEnabled((v) => !v)} className="rounded-xl glass px-4 py-3 text-sm font-bold">{soundEnabled ? <Pause className="me-2 inline h-4 w-4"/> : <Play className="me-2 inline h-4 w-4"/>}{soundEnabled ? "إيقاف الصوت" : "تفعيل الصوت"}</button>
        <button onClick={previewVoice} className="rounded-xl glass px-4 py-3 text-sm font-bold"><Play className="me-2 inline h-4 w-4"/>تجربة الصوت المصري</button>
        <button onClick={askNotifications} className="rounded-xl glass px-4 py-3 text-sm font-bold"><Bell className="me-2 inline h-4 w-4"/>السماح بالإشعارات</button>
      </div>
      <p className="mt-3 text-xs leading-5 text-muted-foreground"><Download className="me-1 inline h-3.5 w-3.5"/>يستخدم الصوت المتاح على جهازك؛ تنزيل مكتبة صوت مصرية تعمل بالخلفية يحتاج ملفات صوت وخدمة تطبيق مخصصة.</p>
    </section>

    {userId && <section className="rounded-3xl glass-strong p-5 shadow-card">
      <h2 className="mb-4 flex items-center gap-2 text-lg font-extrabold"><Clock3 className="h-5 w-5 text-primary"/>مواعيد اليوم</h2>
      {doses.length === 0 ? <p className="rounded-2xl bg-secondary/40 p-5 text-center text-sm text-muted-foreground">لا توجد جرعات بعد — أضف دواءك ومواعيده من الأعلى.</p> : <div className="space-y-3">{doses.map((dose) => <article key={dose.id} className="flex items-center gap-3 rounded-2xl glass p-4"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><BellRing className="h-5 w-5"/></div><div className="min-w-0 flex-1"><h3 className="truncate font-extrabold">{dose.medicine}</h3><p className="text-xs text-muted-foreground">{dose.time} · {dose.meal}</p></div><button aria-label={dose.enabled ? "إيقاف التذكير" : "تفعيل التذكير"} onClick={() => setDoseEnabled(dose)} className="rounded-lg p-2 text-primary">{dose.enabled ? <Check className="h-5 w-5"/> : <Pause className="h-5 w-5"/>}</button><button aria-label="حذف الدواء" onClick={() => deleteDose(dose)} className="rounded-lg p-2 text-destructive"><Trash2 className="h-4 w-4"/></button></article>)}</div>}
    </section>}
    <p className="mt-4 text-center text-xs text-muted-foreground">التذكير لا يحدد الجرعة الطبية. اتبع وصف طبيبك أو الصيدلي، ولا تعتمد على المتصفح كمنبه طبي وحيد.</p>
  </div>;
}