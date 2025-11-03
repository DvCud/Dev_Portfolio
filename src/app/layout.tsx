import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Dev Vyas | Full Stack Developer",
  description: "Portfolio website of Dev Vyas, a Full Stack Developer specializing in Java, Spring Boot, and React.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-gray-950 text-gray-300 min-h-screen`}>
        {children}
      </body>
    </html>
  );
}
