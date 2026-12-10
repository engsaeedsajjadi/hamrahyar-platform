import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "همراه‌یار | مراقبت مطمئن، زندگی آرام‌تر",
  description: "سامانه برنامه‌ریزی و دریافت خدمات مراقبتی سالمندان",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
