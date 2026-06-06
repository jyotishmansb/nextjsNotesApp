import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { ThemeProvider } from "@/components/ThemeProvider";
import ThemeToggle from "@/components/ThemeToggle";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Premium Notes",
  description: "A beautiful Next.js notes app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="data-theme" defaultTheme="dark">
          <div className="app-container">
            <nav className="navbar">
              <div className="nav-brand">
                <Link href="/">
                  <span className="logo-icon">✨</span>
                  Premium Notes
                </Link>
              </div>
              <div className="nav-links">
                <Link href="/" className="nav-link">Home</Link>
                <Link href="/stats" className="nav-link">Stats</Link>
                <Link href="/about" className="nav-link">About</Link>
                <Link href="/notes/create" className="btn-primary ml-auto">New Note</Link>
                <ThemeToggle />
              </div>
            </nav>
            <main className="main-content">
              {children}
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
