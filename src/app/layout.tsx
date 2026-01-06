import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "75 Hard Challenge Tracker",
  description: "Track your 75 Hard mental toughness challenge progress",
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
