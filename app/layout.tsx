import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "@/styles/globals.css";
import "./theme.css";
import { SiteHeader } from "./_components/SiteHeader";
import { Footer } from "@/components/shared/Footer";
import { ThemeToggle } from "./_components/ThemeToggle";
import { GoogleAnalytics } from "./_components/GoogleAnalytics";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CLB NDEC — Cổng thông tin chính thức",
    template: "%s | CLB NDEC",
  },
  description:
    "Website chính thức của Câu lạc bộ NDEC: cập nhật tin tức, sự kiện, cuộc thi và đăng ký ứng tuyển thành viên mới.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={beVietnamPro.variable}>
      <body className="flex min-h-screen flex-col bg-surface-muted text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <Footer />
        <ThemeToggle />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
