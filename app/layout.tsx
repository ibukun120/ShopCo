import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SignupNav from "@/components/navigation/SignupNav";
import Nav from "@/components/navigation/Nav";
import Footer from "@/components/navigation/Footer";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Shop.Co",
  description: "A shopping website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white`}
      >
        <SignupNav/>
        <Nav/>
        {children}

        <Footer/>
      </body>
    </html>
  );
}
