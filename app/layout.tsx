import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Portfolio | Desarrollador Web",
  description:
    "Portafolio profesional de desarrollo web. Proyectos, habilidades y experiencia en React, Next.js, TypeScript y más.",
  keywords: [
    "portafolio",
    "desarrollador web",
    "React",
    "Next.js",
    "TypeScript",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-background text-gray-200 font-sans antialiased">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
