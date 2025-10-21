import type { Metadata } from "next";
import { Nunito_Sans, Work_Sans } from "next/font/google";
import "./globals.css";
import { NavBar } from "./components/home/NavBar";
import Footer from "./components/home/Footer";

const Nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const Work = Work_Sans({
  variable: "--font-work",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CVRéalité",
  description: "La solution complète pour votre évolution professionnelle.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${Nunito.variable} ${Work.variable} antialiased`}
      >
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
