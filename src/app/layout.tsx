import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Onnesha — Digital Product Design & Development Studio",
  description:
    "Onnesha is a premium digital agency for UI/UX, product design, SaaS, web & mobile—strategy, design, and development for modern brands.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="page-grid min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
