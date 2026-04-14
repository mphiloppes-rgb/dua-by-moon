import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { SplashScreen } from "@/components/SplashScreen";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-gradient">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">
          الصفحة غير موجودة
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-2xl gradient-primary px-6 py-3 text-sm font-bold text-primary-foreground shadow-medical"
          >
            العودة للرئيسية
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "معلومات الدواء - دليلك الشامل للبحث عن الأدوية - بواسطة مينا فيلبس" },
      { name: "description", content: "ابحث عن الأدوية، اعرف الأسعار والبدائل المتاحة بسهولة" },
      { name: "author", content: "Mina Philips" },
      { property: "og:title", content: "معلومات الدواء - دليلك الشامل للبحث عن الأدوية - بواسطة مينا فيلبس" },
      { property: "og:description", content: "ابحث عن الأدوية، اعرف الأسعار والبدائل المتاحة بسهولة" },
      { property: "og:type", content: "website" },
      { name: "theme-color", content: "#0D9488" },
      { name: "twitter:title", content: "معلومات الدواء - دليلك الشامل للبحث عن الأدوية - بواسطة مينا فيلبس" },
      { name: "twitter:description", content: "ابحث عن الأدوية، اعرف الأسعار والبدائل المتاحة بسهولة" },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/bCYlynWDepbTViTrIZszwqprOZP2/social-images/social-1776171689731-1000010329.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/bCYlynWDepbTViTrIZszwqprOZP2/social-images/social-1776171689731-1000010329.webp" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/manifest.json" },
      { rel: "apple-touch-icon", href: "/icon-512.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return (
    <div className="min-h-screen">
      <SplashScreen />
      <Header />
      <main className="pb-24 md:pb-8">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
