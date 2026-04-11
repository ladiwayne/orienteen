import type { Metadata } from "next";
import { Space_Grotesk, Manrope } from "next/font/google";
import "./globals.css";

const headingFont = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Orienteen - Africa's Career Discovery Platform for Teens",
  description: "Helping young Africans choose better careers and build future-ready skills through career exposure, industry insights, and practical guidance.",
  metadataBase: new URL("https://www.orienteen.com"),
  openGraph: {
    title: "Orienteen - Africa's Career Discovery Platform for Teens",
    description:
      "Helping young Africans choose better careers and build future-ready skills through career exposure, industry insights, and practical guidance.",
    url: "https://www.orienteen.com",
    siteName: "Orienteen",
    type: "website",
    images: [
      {
        url: "/uploads/1775854512357-iwaria-inc-vWqBjWbc_H4-unsplash.jpg",
        width: 1200,
        height: 630,
        alt: "Young Africans collaborating and learning",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Orienteen - Africa's Career Discovery Platform for Teens",
    description:
      "Helping young Africans choose better careers and build future-ready skills through career exposure, industry insights, and practical guidance.",
    images: ["/uploads/1775854512357-iwaria-inc-vWqBjWbc_H4-unsplash.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#190a30]">{children}</body>
    </html>
  );
}
