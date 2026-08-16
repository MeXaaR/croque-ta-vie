import type { Metadata } from "next";
import "./globals.css";
import { siteUrl } from "./_data/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Croque Ta Vie, avec Anna — Diététicienne nutritionniste à Arreau",
  description: "Croque Ta Vie : Anna Lorand vous accompagne en cabinet, à domicile et en visio pour trouver votre équilibre alimentaire, avec un suivi personnalisé via ALIVIO.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
