import type { Metadata } from "next";
import { Geist, IBM_Plex_Sans, Google_Sans_Code } from "next/font/google";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plex",
});

const sansCode = Google_Sans_Code({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "App",
  description: "Next.js + Neon + Vercel starter",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      suppressHydrationWarning
      className={cn(geist.variable, plexSans.variable, sansCode.variable)}
    >
      <body className="font-sans antialiased">
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster />
      </body>
    </html>
  );
}
