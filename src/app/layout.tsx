import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "ABTalks — Build in Public for 60 Days",
    template: "%s | ABTalks",
  },
  description:
    "ABTalks runs a 60-day coding challenge for Indian college students. One commit a day. One post a day. Ship real projects. Get hired.",
  openGraph: {
    type: "website",
    url: "https://abtalks.in",
    title: "ABTalks — Build in Public for 60 Days",
    description:
      "60 days. One commit a day. One post a day. Join 10,000+ students building in public.",
    images: [
      {
        url: "https://ui-avatars.com/api/?name=AB+Talks&background=7C3AED&color=fff&size=1200",
        width: 1200,
        height: 630,
        alt: "ABTalks — 60 Day Coding Challenge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ABTalks — Build in Public for 60 Days",
    description: "60 days. One commit a day. One post a day. Get hired.",
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
