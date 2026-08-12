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
  metadataBase: new URL("https://www.hcafe.com.vn"),

  title: {
    default: "HCafe | Cà phê giữa lòng Hà Nội",
    template: "%s | HCafe",
  },

  description:
    "HCafe – cà phê biệt thự cổ giữa lòng Hà Nội, nơi thưởng thức cà phê Việt, gặp gỡ và chậm lại.",

  keywords: [
    "HCafe",
    "H Cafe",
    "cà phê Hà Nội",
    "cafe Hà Nội",
    "cà phê Phan Bội Châu",
    "cafe Phan Bội Châu",
    "cà phê Cửa Nam",
    "cafe Cửa Nam",
    "quán cà phê Hà Nội",
    "biệt thự cổ Hà Nội",
  ],

  alternates: {
    canonical: "https://www.hcafe.com.vn",
  },

  openGraph: {
    title: "HCafe | Cà phê giữa lòng Hà Nội",
    description:
      "Một căn biệt thự cổ giữa lòng Hà Nội – nơi dành cho cà phê, những cuộc gặp và những khoảng thở.",
    url: "https://www.hcafe.com.vn",
    siteName: "HCafe",
    locale: "vi_VN",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}