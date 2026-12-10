import type { Metadata, Viewport } from "next";
import { Athiti } from "next/font/google";
import "./globals.css";

// ฟอนต์ Athiti ใช้ทั้งหัวข้อและเนื้อหา
const athiti = Athiti({
  variable: "--font-athiti",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://celebrating-life.vercel.app";

const title = "Celebrating Life | Paws & People แชมพูสำหรับคนและเพื่อนสี่ขา";
const description =
  "ออกไปลุยด้วยกัน กลับมากอดกัน Collection แชมพู Paws & People สำหรับคนและเพื่อนสี่ขา มี Fresh Together สำหรับคู่สายลุย และ Soft Together สำหรับคู่สายกอด จาก Celebrating Life แบรนด์ในเครือ Cosmos & Harmony";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title,
    description,
    siteName: "Celebrating Life",
    locale: "th_TH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#f5f1e1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="th"
      className={`${athiti.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
