import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Magnificent Tandoor | Authentic Indian Restaurant | Family-Friendly Dining",
  description: "Experience the finest Indian cuisine at Magnificent Tandoor. Family-friendly restaurant offering authentic tandoor dishes, traditional curries, and a cozy dining atmosphere. Reserve your table today!",
  keywords: ["Magnificent Tandoor", "Indian restaurant", "tandoor cuisine", "family dining", "authentic Indian food", "best Indian restaurant"],
  openGraph: {
    title: "Magnificent Tandoor | Authentic Indian Restaurant",
    description: "Experience authentic Indian cuisine in a warm, family-friendly atmosphere",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navigation />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
