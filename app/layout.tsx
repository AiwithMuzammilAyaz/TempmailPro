import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TempMailPro — Temporary Inbox",
  description: "A simple temporary inbox demo. Real email delivery requires domain and provider setup.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
