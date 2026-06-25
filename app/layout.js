import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "AutoShelf AI — Intelligent Inventory Management",
  description:
    "AutoShelf AI autonomously monitors inventory, generates purchase orders, communicates with suppliers, and manages stock operations using IoT, AI, and WhatsApp automation.",
  keywords: "inventory management, AI, IoT, ESP32, Flutter, Firebase, Gemini AI, WhatsApp automation",
  openGraph: {
    title: "AutoShelf AI — Intelligent Inventory Management",
    description: "AI-powered smart inventory management with IoT, Agentic AI, and WhatsApp automation.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full bg-[#030712] text-slate-100 antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
