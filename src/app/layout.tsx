import { ToastContainer } from "react-toastify";
import type { Metadata } from "next";
import Script from "next/script";
import "swiper/css/bundle";
import "./globals.scss";
import WhatsAppWidget from "@/components/common/WhatsAppWidget";
import { BUSINESS_INFO, SITE_ORIGIN } from "@/lib/seo/business";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: "Printing Press in Karachi — Perfect Printing Solution",
  description: BUSINESS_INFO.defaultDescription,
  icons: {
    icon: [{ url: "/assets/images/logo/favicon.webp", type: "image/webp" }],
    shortcut: ["/assets/images/logo/favicon.webp"],
    apple: [{ url: "/assets/images/logo/favicon.webp", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-PK" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/assets/images/logo/favicon.webp" type="image/webp" />
        <link rel="shortcut icon" href="/assets/images/logo/favicon.webp" type="image/webp" />
      </head>
      <body suppressHydrationWarning>
        {GA_ID ? (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${GA_ID}');`}
            </Script>
          </>
        ) : null}
        {children}
        <WhatsAppWidget />
        <ToastContainer />
      </body>
    </html>
  );
}
