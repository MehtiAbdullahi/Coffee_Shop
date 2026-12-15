import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AzarMehr, GavencyFreeRegular, plusJakartaSans, poetsenOne } from "./fonts";
import { getSession } from "@/services/session";
import Providers from "@/redux/Providers";
import AuthProvider from "@/redux/AuthProvider";
import ScrollToTop from "@/components/scroll-to-top/ScrollToTop";
import { Toaster } from "sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Coffee Shop",
  description: "Coffe Shop",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const session = await getSession();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        className={`flex min-h-full flex-col ${plusJakartaSans.variable} ${GavencyFreeRegular.variable} ${poetsenOne.variable} ${AzarMehr.variable}`}
      >
        <Providers>
          <AuthProvider initialUser={session}>
            <ScrollToTop />
            <Toaster position="top-right" richColors />
            {children}
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
