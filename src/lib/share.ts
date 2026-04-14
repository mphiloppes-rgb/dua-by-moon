import type { Drug } from "./api";

export async function shareDrug(drug: Drug) {
  const text = `💊 ${drug.name}\n💰 السعر: ${drug.price} جنيه\n\nعبر تطبيق دوا - مساعدك الطبي الذكي`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: drug.name,
        text,
      });
      return;
    } catch {
      // User cancelled or error, fall through to clipboard
    }
  }

  // Fallback: copy to clipboard
  try {
    await navigator.clipboard.writeText(text);
    alert("تم نسخ بيانات الدواء!");
  } catch {
    // Final fallback
    const textarea = document.createElement("textarea");
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
    alert("تم نسخ بيانات الدواء!");
  }
}
