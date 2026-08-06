import type { Metadata } from "next";
import { Space_Grotesk, Outfit } from "next/font/google";

import "./globals.css";
import { MainLayout } from "@/components/layout/MainLayout";
import { profile } from "@/data/profile";

const sansFont = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

const headingFont = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://advijithkumar.adawnix.in"),
  title: `${profile.name} | Portfolio`,
  description: profile.about.intro,
  openGraph: {
    title: `${profile.name} | Portfolio`,
    description: profile.about.intro,
    images: [
      {
        url: profile.avatar,
        width: 1200,
        height: 630,
        alt: `${profile.name}`,
      },
    ],
  },
};
// entry point
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sansFont.variable} ${headingFont.variable} h-full antialiased`}
    >
      <body className="min-h-full pl-4 pr-4 bg-background text-foreground">
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}