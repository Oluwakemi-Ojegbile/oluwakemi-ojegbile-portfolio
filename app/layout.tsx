import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const headingFont = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  preload: false,
  fallback: ["system-ui", "sans-serif"],
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "Oluwakemi Ojegbile | Senior Frontend Engineer",
  description:
    "Senior Frontend Engineer and Team Lead specializing in React, TypeScript, and high-performing SaaS & Fintech experiences. Based in Lagos, Nigeria and open to global remote roles.",
  keywords: [
    "Senior Frontend Engineer",
    "React",
    "TypeScript",
    "SaaS",
    "Fintech",
    "Remote",
    "Frontend Architect",
    "Lagos Nigeria",
  ],
  authors: [{ name: "Oluwakemi Ojegbile" }],
  metadataBase: new URL("https://oluwakemiojegbile.com"),
  openGraph: {
    title: "Oluwakemi Ojegbile | Senior Frontend Engineer",
    description:
      "Senior Frontend Engineer and Team Lead delivering performant, accessible, and scalable interfaces for global SaaS and Fintech teams.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oluwakemi Ojegbile | Senior Frontend Engineer",
    description:
      "React & TypeScript specialist focused on performance, accessibility, and DX for modern product teams.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${headingFont.variable} ${bodyFont.variable} antialiased`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
