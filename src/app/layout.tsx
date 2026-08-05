import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import { MainLayout } from "@/components/layout/MainLayout";
import { profile } from "@/data/profile";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full pl-4 pr-4 bg-background text-foreground">
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}