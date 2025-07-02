import ScrollToTopButton from "@/components/ui/ScrollToTopButton/ScrollToTopButton";
import { NextUiProvider } from "@/lib/providers/NextUIProvider";
import ReduxProvider from "@/redux/ReduxProvider";
import type { Metadata } from "next";
import { Roboto } from "next/font/google";

import { Toaster } from "sonner";
import "./globals.css";
import FacebookPixel from "@/FacebookPixel";


const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: '--font-roboto', // ✅ CSS variable
});


export const metadata: Metadata = {
  title: "Engineering Services",
  description:
    "Engineering Services",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4743849065459298"
          crossOrigin="anonymous"
        />
      </head>
      <body
        suppressHydrationWarning={true}
        className={`${roboto.variable}  antialiased !bg-white`}
      >
        <NextUiProvider>
          <ReduxProvider>
            <>
              <div className="min-h-screen grid grid-rows-[auto_1fr_auto] max-w-[100vw] overflow-hidden">
                <FacebookPixel />
                {children}
              </div>
              <ScrollToTopButton />
              <Toaster />
            </>
          </ReduxProvider>
        </NextUiProvider>
      </body>
    </html>
  );
}
