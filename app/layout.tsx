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
  "카페와 베이커리가 쓰는 매장 운영 앱과 식자재 주문 시스템을 만드는 개발자 안현준의 포트폴리오입니다.";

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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${suit.variable} ${paperlogy.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
