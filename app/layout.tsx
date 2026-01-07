import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { createClient } from '@/prismicio'
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const generateMetadata = async (): Promise<Metadata> => {
  const client = createClient()
  const page = await client.getSingle("marketing_page");

  return {
    title: page.data.seo_title?? "Flowly",
    description: page.data.seo_description ?? "Flowly"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
