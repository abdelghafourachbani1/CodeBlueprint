import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import type { Metadata } from "next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export const metadata: Metadata = {
metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "CodeBlueprint | Learn Design Patterns",
    template: "%s | CodeBlueprint",
  },
  description:
    "Learn software design patterns through clear explanations, practical TypeScript examples, and guides covering Creational, Structural, and Behavioral patterns.",
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header/>
          <main>
            {children}
          </main>
        <Footer/>
      </body>
    </html>
  );
}
