import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "POXIOL - Professional Custom Sportswear",
  description: "Elite custom sports uniforms for soccer, basketball, and more.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
