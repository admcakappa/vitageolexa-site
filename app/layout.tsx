import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VitaGeoLexa S.R.L.",
  description: "Medicina Laboral & Salud Ocupacional - Neuquén, Argentina",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}