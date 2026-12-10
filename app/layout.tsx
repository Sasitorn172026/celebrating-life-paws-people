import type { Metadata, Viewport } from "next";
import { Itim, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const heading = Itim({
  variable: "--font-heading",
  subsets: ["thai", "latin"],
  weight: "400",
});

const body = Noto_Sans_Thai({
  variable: "--font-body",
  subsets: ["thai", "latin"],
});

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

const title = "Celebrating Life | Paws & People แชมพูสำหรับคนและเพื่อนสี่ขา";
const description =
  "ออกไปลุยด้วยกัน กลับมากอดกัน คอลเลกชันแชมพู Paws & People สำหรับคนและเพื่อนสี่ขา มี Fresh Together สำหรับคู่สายลุย และ Soft Together สำหรับคู่สายกอด จาก Celebrating Life แบรนด์ในเครือ Cosmos & Harmony";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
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
      className={`${heading.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
