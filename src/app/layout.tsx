import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "First Class Head Quarters",
  description:
    "Operational hub for SOPs, tools, team coordination, and KPI tracking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publishableKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;
  const hasClerk = Boolean(publishableKey);

  if (!hasClerk) {
    console.warn(
      "Clerk publishable key is not set. Authentication components will render in demo mode until real keys are provided.",
    );
  }

  return (
    <html lang="en">
      {hasClerk ? (
        <ClerkProvider publishableKey={publishableKey}>
          <body
            className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-black text-white antialiased`}
          >
            {children}
          </body>
        </ClerkProvider>
      ) : (
        <body
          className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-black text-white antialiased`}
        >
          {children}
        </body>
      )}
    </html>
  );
}
