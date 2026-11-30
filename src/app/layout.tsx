import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import RouteGuard from "@/components/auth/RouteGuard";
import ToastProvider from "@/components/toast/ToastProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PizzaHub | Fresh Pizza, Made with Passion",
  description:
    "Discover delicious, freshly prepared pizzas at PizzaHub. Explore the menu, customize your orders, and enjoy a seamless online pizza ordering experience.",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Suspense fallback={<>{children}</>}>
          <RouteGuard>{children}</RouteGuard>
        </Suspense>
        <ToastProvider />
      </body>
    </html>
  );
}
