import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trailblazers To-Do",
  description: "A simple to-do list app with user accounts, built for the ATF AI Challenge warmup.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-slate-50 text-slate-900 selection:bg-emerald-100">{children}</body>
    </html>
  );
}
