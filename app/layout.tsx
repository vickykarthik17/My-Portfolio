import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-dun-five-23.vercel.app"),
  title: {
    default: "Vikram Karthik Krovi | Data Analyst & Data Scientist",
    template: "%s | Vikram Karthik Krovi",
  },
  description:
    "Data Analyst and Data Science enthusiast specializing in Python, SQL, machine learning, and cloud data engineering. Transforming data into actionable insights.",
  keywords: [
    "Venkata Sai Vikram Karthik Krovi",
    "Vikram Karthik",
    "Data Analyst",
    "Data Scientist",
    "Python Developer",
    "Machine Learning",
    "Power BI",
    "SQL",
    "AWS",
    "Hyderabad",
    "Fresher",
    "Entry Level",
  ],
  authors: [{ name: "Venkata Sai Vikram Karthik Krovi" }],
  creator: "Venkata Sai Vikram Karthik Krovi",
  openGraph: {
    title: "Vikram Karthik Krovi | Data Analyst & Data Scientist",
    description:
      "Transforming data into actionable insights. Python, SQL, ML, and cloud analytics portfolio.",
    url: "https://portfolio-dun-five-23.vercel.app",
    siteName: "Vikram Karthik Krovi Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vikram Karthik Krovi | Data Analyst & Data Scientist",
    description:
      "Transforming data into actionable insights. Python, SQL, ML, and cloud analytics portfolio.",
  },
  robots: { index: true, follow: true },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background text-foreground">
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
