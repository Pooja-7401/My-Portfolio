import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pooja Devrao Kanse | Frontend Developer",
  description:
    "Frontend Developer specializing in React.js and Next.js — building scalable, responsive, and high-performance web applications.",
  keywords: [
    "Frontend Developer", "React", "Next.js", "TypeScript", "Tailwind CSS",
    "Portfolio", "Pooja Kanse", "Web Developer",
  ],
  openGraph: {
    title: "Pooja Devrao Kanse | Frontend Developer",
    description: "Building scalable, responsive, and high-performance web experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
