import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Notion Project Dashboard",
  description: "Minimal project management dashboard for freelancers.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-[#FAFAFA] text-neutral-900 min-h-screen antialiased flex flex-col`}>
        <Navbar />
        <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-12">
          {children}
        </main>
      </body>
    </html>
  );
}
