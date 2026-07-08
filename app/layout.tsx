import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "XLChess Hero | Stage 2 Assessment",
  description:
    "A polished Next.js recreation and improvement of the XLChess homepage hero section.",
};

export const viewport: Viewport = {
  themeColor: "#090e2a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
