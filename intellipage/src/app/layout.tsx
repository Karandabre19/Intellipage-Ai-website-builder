import type { Metadata } from "next";
import "./globals.css";
import { Figtree } from "next/font/google";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import Header from "@/components/ui/header-navbar";
import logo from "@/assets/logo.png";
import { ClerkProvider } from "@clerk/nextjs";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "IntelliPage",
  description: "Ai website builder",
  icons: {
    icon: String(logo),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={cn("font-sans", figtree.variable)}
        suppressHydrationWarning
      >
        <body>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <TooltipProvider>
              <main>
                <header className="fixed inset-x-0 top-0 left-0 z-50 w-full h-16 border-b border-white/10  backdrop-blur-md  ">
                  <Header />
                </header>
                {children}
              </main>
            </TooltipProvider>
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
