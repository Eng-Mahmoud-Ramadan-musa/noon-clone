import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "./providers/ThemPrvider";
import StateProvider from "./providers/StatePrvider";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Your Store Name",
  description: "Best products at great prices.",
  openGraph: {
    title: "Your Store Name",
    description: "Best products at great prices.",
    images: ["/vercel.svg"],
  },
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`flex flex-col gap-8 ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* <ThemeProvider defaultTheme="system" storageKey="theme"> */}
          <StateProvider>
            <Header />
            <main className="w-full min-h-3/4 mt-28 sm:mt-20">
              {children}
            </main>
            <Footer />

          </StateProvider>
        {/* </ThemeProvider> */}
      </body>
    </html>
  );
}