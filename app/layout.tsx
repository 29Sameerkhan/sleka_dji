import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "SLEKA Industries",
  description: "Precision engineering and global performance for high-performance submersible pump systems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}> 
      <body className="min-h-full bg-white text-[color:var(--text-primary)] antialiased">
        {children}
      </body>
    </html>
  );
}
