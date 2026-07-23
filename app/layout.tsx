import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "El camino de Vera",
  description: "Un roadbook familiar para acompañar los primeros sabores de Vera.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
