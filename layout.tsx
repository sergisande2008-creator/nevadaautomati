import type { Metadata } from "next";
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
  title: "Nevada Automations | Transformación de empresas con IA",
  description: "Optimiza tus procesos, reduce costes y escala tu negocio con soluciones de Inteligencia Artificial a medida. En Nevada Automations creamos el futuro de tu empresa hoy.",
  metadataBase: new URL("https://infonevadaautomations.com"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "https://v3b.fal.media/files/b/tiger/qez6Lf9wm8CQAm5vABT7p.jpg",
    apple: "https://v3b.fal.media/files/b/tiger/qez6Lf9wm8CQAm5vABT7p.jpg",
  },
};

  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="es">
        <head>
          <meta name="google-site-verification" content="fOH1See9uOE3274y7LmNf7ayOOFOe6JbWkR2pV-igQk" />
        </head>
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
        {children}
      </body>
    </html>
  );
}
