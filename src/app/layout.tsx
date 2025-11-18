import type { Metadata } from "next";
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
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
