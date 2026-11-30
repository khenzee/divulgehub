import { Suspense } from "react";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/global/Navbar";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "DivulgeHub — Building Solutions. Unlocking Potential.",
  description:
    "Software agency and engineering academy. Custom software, business websites, AI integration, consulting, and project-driven tech training.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white">
        <Suspense>
          <Navbar />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
