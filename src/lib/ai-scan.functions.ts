import { createServerFn } from "@tanstack/react-start";

interface ScanInput {
  imageBase64: string; // data URL or pure base64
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

const SYSTEM_PROMPT = `أنت خبير صيدلي متخصص في التعرف على الأدوية من صور العلب والشرائط.
مهمتك:
1. اقرأ كل النصوص المكتوبة على العلبة/الشريط/الدواء بدقة (عربي وإنجليزي)
2. حدد الاسم التجاري للدواء (Brand name)
3. حدد المادة الفعالة (Active ingredient)
4. ارجع استعلام بحث مناسب يساعد في إيجاد الدواء في قاعدة البيانات

أرجع دائما JSON عبر استدعاء الأداة identify_drug.`;

export const scanDrugImage = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => {
    const data = input as ScanInput;
    if (!data?.imageBase64 || typeof data.imageBase64 !== "string") {
      throw new Error("imageBase64 required");
    }
    if (data.imageBase64.length > 8_000_000) {
      throw new Error("الصورة كبيرة جدا، حاول صورة أصغر");
    }
    return data;
  })
  .handler(async ({ data }: { data: ScanInput }): Promise<ScanResult> => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("LOVABLE_API_KEY غير مهيأ");

    const imageUrl = data.imageBase64.startsWith("data:")
      ? data.imageBase64
      : `data:image/jpeg;base64,${data.imageBase64}`;

    const body = {
      model: "google/gemini-2.5-flash",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        {
          role: "user",
          content: [
            {
              type: "text",
              text: "تعرف على هذا الدواء من الصورة واقرأ كل التفاصيل المكتوبة عليه.",
            },
            { type: "image_url", image_url: { url: imageUrl } },
          ],
        },
      ],
      tools: [
        {
          type: "function",
          function: {
            name: "identify_drug",
            description: "Identify the drug from the package image",
            parameters: {
              type: "object",
              properties: {
                drugName: {
                  type: "string",
                  description: "اسم الدواء التجاري كما هو مكتوب",
                },
                activeIngredient: {
                  type: "string",
                  description: "المادة الفعالة",
                },
                brand: {
                  type: "string",
                  description: "الشركة المصنعة",
                },
                searchQuery: {
                  type: "string",
                  description:
                    "أفضل كلمة للبحث عنها في قاعدة بيانات الأدوية المصرية (الاسم التجاري بالإنجليزي عادة)",
                },
                confidence: {
                  type: "string",
                  enum: ["high", "medium", "low"],
                },
                rawText: {
                  type: "string",
                  description: "كل النصوص التي قرأتها من الصورة",
                },
                notes: {
                  type: "string",
                  description: "ملاحظات إضافية عن الدواء (اختياري)",
                },
              },
              required: [
                "drugName",
                "activeIngredient",
                "brand",
                "searchQuery",
                "confidence",
                "rawText",
                "notes",
              ],
              additionalProperties: false,
            },
          },
        },
      ],
      tool_choice: { type: "function", function: { name: "identify_drug" } },
    };

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error("AI scan error", res.status, errText);
      if (res.status === 429) {
        throw new Error("تم تجاوز حد الطلبات، حاول بعد قليل");
      }
      if (res.status === 402) {
        throw new Error("نفدت رصيد الذكاء الاصطناعي، اشحن المحفظة");
      }
      throw new Error("فشل التعرف على الصورة");
    }

    const json = await res.json();
    const toolCall = json?.choices?.[0]?.message?.tool_calls?.[0];
    const argsStr = toolCall?.function?.arguments;
    if (!argsStr) {
      throw new Error("لم يتمكن الذكاء الاصطناعي من قراءة الصورة");
    }

    try {
      const parsed = JSON.parse(argsStr) as ScanResult;
      return parsed;
    } catch {
      throw new Error("استجابة غير صالحة من الذكاء الاصطناعي");
    }
  });
