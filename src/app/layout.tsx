import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import "./globals.css";

import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/themeprovider";
import Navbar from "@/components/navbar";
import MobileNav from "@/components/mobilenav";
import Footer from "@/components/footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://downloadables.ansorg.dev/"),
  title: {
    default: "Downloadables",
    template: "%s | Downloadables",
  },
  description: "Just Download It!",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const FeedbackOverlay =
    process.env.NODE_ENV === "development"
      ? (await import("@/components/dev/FeedbackOverlay")).FeedbackOverlay
      : null;

  return (
    <html lang="en" className={GeistSans.className} suppressHydrationWarning>
      <head />
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <MobileNav />
          {children}
          <Footer />
          <Toaster />
          {FeedbackOverlay ? <FeedbackOverlay /> : null}
        </ThemeProvider>
      </body>
    </html>
  );
}
