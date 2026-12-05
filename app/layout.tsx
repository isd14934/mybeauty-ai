import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyBeauty AI | Your Personal Beauty Guide",
  description:
    "Personalized skincare, haircare and self-care guidance powered by AI.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
