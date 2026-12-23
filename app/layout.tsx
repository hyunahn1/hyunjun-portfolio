import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const suit = localFont({
  src: "./fonts/SUIT-Variable.woff2",
  variable: "--font-suit",
  weight: "100 900",
  display: "swap",
});

const paperlogy = localFont({
  src: [
    { path: "./fonts/Paperlogy-7Bold.woff2", weight: "700" },
    { path: "./fonts/Paperlogy-8ExtraBold.woff2", weight: "800" },
  ],
  variable: "--font-paperlogy",
  display: "swap",
});

const description =
  "개인 카페가 쓰는 매장 운영 앱과 주문 시스템을 만드는 개발자 안현준의 포트폴리오입니다.";

export const metadata: Metadata = {
  title: "안현준 | Forward Deployed Engineer",
  description,
  openGraph: {
    title: "안현준 | Forward Deployed Engineer",
    description,
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" data-scroll-behavior="smooth" className={`${suit.variable} ${paperlogy.variable} h-full antialiased`}>
      <head>
        {/* 최초 문서에서 브라우저가 앵커를 찾기 전에 처리한다. Link 복귀 시에는 실행되지 않는다. */}
        <script dangerouslySetInnerHTML={{ __html: `
          (() => {
            const navigation = performance.getEntriesByType("navigation")[0];
            if (location.pathname !== "/" || navigation?.type === "back_forward") return;

            const previous = history.scrollRestoration;
            history.scrollRestoration = "manual";
            if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);

            // pageshow 직후 브라우저가 이전 위치를 복원하는 동안에는 manual을 유지한다.
            addEventListener("pageshow", (event) => {
              requestAnimationFrame(() => {
                if (!event.persisted && location.pathname === "/" && !location.hash) {
                  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                }
                history.scrollRestoration = previous;
              });
            }, { once: true });
          })();
        ` }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
