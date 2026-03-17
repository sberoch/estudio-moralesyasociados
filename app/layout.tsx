import { Inter, Bitter, Open_Sans, Source_Code_Pro } from "next/font/google"
import type { Metadata } from "next"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { WhatsAppButton } from "@/components/layout/whatsapp-button"
import { Toaster } from "@/components/ui/sonner"
import { cn } from "@/lib/utils"

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin", "latin-ext"],
  variable: "--font-source-code-pro",
})

const openSans = Open_Sans({
  subsets: ["latin", "latin-ext"],
  variable: "--font-open-sans",
})

const bitter = Bitter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-bitter",
})

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

export const metadata: Metadata = {
  title:
    "Estudio Contable Morales & Asociados | Soluciones Inteligentes para Pymes",
  description:
    "Estudio contable en Ramos Mejia, Buenos Aires. Mas de 32 años asesorando Pymes. Impuestos, sueldos, sociedades, Mercado Libre y comercio exterior. CABA y Gran Buenos Aires. Av. de Mayo 1201.",
  openGraph: {
    title: "Estudio Contable Morales & Asociados",
    description:
      "Soluciones inteligentes para Pymes. Mas de 32 años de trayectoria en Ramos Mejia. Impuestos, sueldos, sociedades y comercio exterior.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        inter.variable,
        bitter.variable,
        openSans.variable,
        sourceCodePro.variable
      )}
    >
      <body className="font-sans">
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
