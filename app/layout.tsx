import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hana — Your AI finds your person",
  description:
    "Build your Shimmer. Let it find your match. Join the Hana waitlist for AI-native dating that does the searching for you.",
  openGraph: {
    title: "Hana — Your AI finds your person",
    description: "Build your Shimmer. Let it find your match.",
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
      <body className="antialiased bg-navy text-cream font-sans">
        {children}
      </body>
    </html>
  );
}
