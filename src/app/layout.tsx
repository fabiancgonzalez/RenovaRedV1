import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import AuthProvider from "@/components/providers/auth-provider";
import LoadingProvider from "@/components/providers/loading-provider";

const poppins = Poppins({
  variable: "--font-poppins-sans",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "RenovaRed- Cambia basura por saldo digital",
  description:
    "Convierte basura en saldo digital y ayuda al medio ambiente con RenovaRed.",
  alternates: {
  canonical: `${process.env.APP_URL}/`,
},
openGraph: {
  title: "RenovaRed - Cambia basura por saldo digital",
  description: "Plataforma comunitaria para cambiar basura por saldo digital.",
  url: `${process.env.APP_URL}/`,
  siteName: "RenovaRed",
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
      <body
        style={{ overflow: "hidden" }}
        className={`${poppins.className} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LoadingProvider>
            <AuthProvider>
              {children}
              <Toaster />
            </AuthProvider>
          </LoadingProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
