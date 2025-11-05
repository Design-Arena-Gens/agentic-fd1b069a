import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Affiliate Marketing Hub",
  description: "Generate compelling content for Instagram and YouTube to promote your affiliate products",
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
