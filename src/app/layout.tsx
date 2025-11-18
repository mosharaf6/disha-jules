import type { Metadata } from "next";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "Disha Jules",
  description: "Next.js template for Disha Jules",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased flex flex-col min-h-screen">
        <Nav />
        <main className="flex-grow container mx-auto px-4">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
