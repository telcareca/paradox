import type { Metadata } from "next"
import { Nunito_Sans } from "next/font/google"
import "./globals.css"

const nunitoSans = Nunito_Sans({ 
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito-sans"
})

export const metadata: Metadata = {
  title: "OLX - PlayStation 5",
  description: "PlayStation 5 - Anuncio OLX",
  authors: [{ name: "OLX" }],
  openGraph: {
    title: "OLX - PlayStation 5",
    description: "PlayStation 5 - Anuncio OLX",
    type: "website",
    images: ["https://static.olx.com.br/external/favicons/favicon-96x96.png"],
  },
  twitter: {
    card: "summary_large_image",
    site: "@OLXBrasil",
    images: ["https://static.olx.com.br/external/favicons/favicon-96x96.png"],
  },
  icons: {
    icon: [
      { url: "https://static.olx.com.br/external/favicons/favicon-16x16.png", sizes: "16x16" },
      { url: "https://static.olx.com.br/external/favicons/favicon-32x32.png", sizes: "32x32" },
      { url: "https://static.olx.com.br/external/favicons/favicon-96x96.png", sizes: "96x96" },
    ],
    apple: "https://static.olx.com.br/external/favicons/apple-icon-180x180.png",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={`${nunitoSans.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
