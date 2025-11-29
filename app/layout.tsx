import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "SkillForge India | Learn to Make Real Money Online",
  description: "India's #1 platform for learning money-making skills. Master Trading, Instagram, YouTube, E-commerce & more from verified earners making ₹10L+/month.",
  keywords: "make money online, trading course, instagram growth, youtube automation, dropshipping india, crypto trading, passive income, side hustle",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
