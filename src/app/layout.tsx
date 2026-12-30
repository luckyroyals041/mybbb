
import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Her Little Universe ♡",
  description:
    "A little universe filled with memories, letters and love.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

return (
  <html lang="en">
    <body
      className={`${dmSans.variable} ${playfair.variable} antialiased`}
    >
      <SiteHeader />
      {children}
      <SiteFooter />
    </body>
  </html>
);

}
