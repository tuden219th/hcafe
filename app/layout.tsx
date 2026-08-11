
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
  title: "HCafe | Cà phê giữa lòng Hà Nội",
  description:
    "HCafe – một căn biệt thự cổ giữa lòng Hà Nội, nơi thưởng thức cà phê Việt, gặp gỡ và chậm lại.",

  openGraph: {
    title: "HCafe | Cà phê giữa lòng Hà Nội",
    description:
      "Một căn biệt thự cổ giữa lòng Hà Nội – nơi dành cho cà phê, những cuộc gặp và những khoảng thời gian chậm lại.",
    siteName: "HCafe",
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/images/hcafe-logo.png",
        width: 1200,
        height: 630,
        alt: "HCafe – Cà phê giữa lòng Hà Nội",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "HCafe | Cà phê giữa lòng Hà Nội",
    description:
      "Một căn biệt thự cổ giữa lòng Hà Nội – nơi dành cho cà phê, những cuộc gặp và những khoảng thời gian chậm lại.",
    images: ["/images/hcafe-logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}