
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UK.My Portfolio",
  description: "Personal UI/UX Designer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
