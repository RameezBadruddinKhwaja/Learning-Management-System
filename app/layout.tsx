import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LMS - Learning Management System",
  description: "A production-ready Learning Management System with AI-powered features",
  keywords: ["learning", "education", "courses", "online learning", "LMS"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "LMS - Learning Management System",
    description: "A production-ready Learning Management System with AI-powered features",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
