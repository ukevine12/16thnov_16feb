
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import AuthProvider from "@/components/AuthProvider";
import ReduxProvider from "@/redux/provider";
import ReduxAuthGuard from "@/redux/ReduxAuthGuard";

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
  title: "Drameeo",
  description: "Movie streaming website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ReduxProvider>
          <AuthProvider>
            <ReduxAuthGuard>
              {children}
            </ReduxAuthGuard>
          </AuthProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
