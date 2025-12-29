import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CV PELANGI INDAH - Konstruksi Jaringan Irigasi dan Drainase",
  description: "CV PELANGI INDAH adalah perusahaan konstruksi terpercaya yang bergerak di bidang jaringan irigasi dan drainase. Melayani proyek infrastruktur air berkualitas tinggi di Sumatera Selatan.",
  keywords: ["CV PELANGI INDAH", "konstruksi irigasi", "drainase", "jaringan irigasi", "konstruksi sipil", "Baturaja", "Ogan Komering Ulu", "Sumatera Selatan"],
  authors: [{ name: "CV PELANGI INDAH" }],
  icons: {
    icon: "/logo.png",
  },
  openGraph: {
    title: "CV PELANGI INDAH - Konstruksi Jaringan Irigasi dan Drainase",
    description: "Perusahaan konstruksi terpercaya untuk jaringan irigasi dan drainase di Sumatera Selatan",
    url: "https://cvpelangiindah.co.id",
    siteName: "CV PELANGI INDAH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CV PELANGI INDAH - Konstruksi Irigasi & Drainase",
    description: "Solusi konstruksi jaringan irigasi dan drainase terpercaya di Sumatera Selatan",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <meta name="facebook-domain-verification" content="0m79qtbxqspvj46hbswsw41grogdan" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <Header />
        <main className="pt-16">
          {children}
        </main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
