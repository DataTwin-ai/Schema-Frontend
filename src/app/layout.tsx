import type { Metadata } from "next";
import "./globals.css";

// Retired (darp-v2 pl-p5-10): the page only points to the admin console, so the wizard's
// auth and workflow providers are no longer mounted.
export const metadata: Metadata = {
  title: "DataTwin Schema Generator (retired)",
  description: "The Schema Generator is retired; class prompts and versions live in the DataTwin admin console.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 antialiased h-screen overflow-hidden flex flex-col transition-colors duration-150 font-sans">
        {children}
      </body>
    </html>
  );
}
