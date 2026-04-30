import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";

export const metadata: Metadata = {
  title: "Ayyanar K | Full Stack Developer",
  description:
    "Portfolio of Ayyanar K, a full stack developer building healthcare, mobile, and cloud-backed products with React, Next.js, NestJS, FastAPI, and PostgreSQL."
};

type RootLayoutProps = Readonly<{
  children: ReactNode;
}>;

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
