import { createFileRoute } from "@tanstack/react-router";
import { getTestPageText } from "@/lib/site-texts.functions";

export const Route = createFileRoute("/text-edit-test")({
  loader: () => getTestPageText(),
  errorComponent: () => <p role="alert">تعذّر تحميل النص. أعد تحميل الصفحة للمحاولة مرة أخرى.</p>,
  notFoundComponent: () => <p>الصفحة غير موجودة.</p>,
  head: () => ({
    meta: [
      { title: "Text edit test" },
      { name: "description", content: "Standalone text editing test page." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Text edit test" },
      { property: "og:description", content: "Standalone text editing test page." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

// Standalone direct-only route. No navigation links point here.
function Index() {
  const text = Route.useLoaderData();
  return (
    <main className="flex min-h-screen w-full items-center justify-center px-4">
      <p className="text-[60px] leading-[60px] font-bold" dir="ltr">{text}</p>
    </main>
  );
}
