import type { Metadata } from "next";
import { AppToaster } from "@/components/app-toaster";
import "./globals.css";

export const metadata: Metadata = { title: "React Next Assignment", description: "لوحة إدارة تطبيق المتجر" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        {children}
        <AppToaster />
      </body>
    </html>
  );
}
