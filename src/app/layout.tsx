import type { Metadata } from "next";
import { Be_Vietnam_Pro, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "MAI HƯƠNG Bridal | Cho thuê áo cưới Cần Thơ",
  description:
    "Cho thuê váy cưới, veston, áo dài cưới, trang điểm cô dâu, chụp hình và quay phim trọn gói tại Ninh Kiều, Cần Thơ. Đặt lịch qua Zalo 0909 101 110.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      data-scroll-behavior="smooth"
      className={`${beVietnam.variable} ${cormorant.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
