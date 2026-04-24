import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bitki Öneri Sistemi | Uzman Sistem",
  description: "Yapay zeka destekli bitki öneri asistanı",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>
        <div className="container">{children}</div>
      </body>
    </html>
  );
}