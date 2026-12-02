import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "./site";

const sans = localFont({
  src: "./fonts/petbridge-sans.woff2",
  weight: "45 930",
  display: "swap",
  variable: "--font-petbridge",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: site.url },
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.url,
    siteName: site.name,
    locale: "ko_KR",
    type: "website",
    images: [{
      url: site.socialImage,
      width: 1200,
      height: 630,
      alt: "반려견을 안고 있는 사람",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [{ url: site.socialImage, alt: "반려견을 안고 있는 사람" }],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={sans.variable}>
      <body>{children}</body>
    </html>
  );
}
