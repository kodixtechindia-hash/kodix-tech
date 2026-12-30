
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { notFound } from "next/navigation";
import Script from "next/script";

import { routing } from "../../i18n/routing";
import "../globals.css";
import Chatbot from "./components/chatbot/Chatbot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  const isTamil = locale === "ta";

  return {
    metadataBase: new URL("https://kodix.co.in"),

    title: {
      default: isTamil
        ? "KODIX Technologies | இணையதள மற்றும் மென்பொருள் தீர்வுகள்"
        : "KODIX Technologies | Website & Software Development",
      template: "%s | KODIX Technologies",
    },

    description: isTamil
      ? "உங்கள் வணிகத்திற்கான இணையதளங்கள், மின் வணிகம் மற்றும் இணைய பயன்பாட்டு தீர்வுகள்."
      : "Professional website development, e-commerce and web application solutions for your business.",

    // KODIX Favicon Configuration
    icons: {
      icon: [
        {
          url: "/favicon.ico",
          type: "image/x-icon",
        },
        {
          url: "/kodix-favicon.png",
          type: "image/png",
          sizes: "512x512",
        },
      ],
      apple: [
        {
          url: "/apple-icon.png",
          sizes: "180x180",
          type: "image/png",
        },
      ],
    },
  };
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NextIntlClientProvider messages={messages}>
          {children}
          <Chatbot />
        </NextIntlClientProvider>

        
<body className="min-h-full flex flex-col">

  {/* Google Tag Manager */}
  <Script
    id="gtm-data-layer"
    strategy="afterInteractive"
    dangerouslySetInnerHTML={{
      __html: `
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          'gtm.start': new Date().getTime(),
          event: 'gtm.js'
        });
      `,
    }}
  />

  <Script
    id="google-tag-manager"
    strategy="afterInteractive"
    src="https://www.googletagmanager.com/gtm.js?id=GTM-WKNZGNDD"
  />

  {/* Google Tag Manager - No Script */}
  <noscript>
    <iframe
      src="https://www.googletagmanager.com/ns.html?id=GTM-WKNZGNDD"
      height="0"
      width="0"
      style={{
        display: "none",
        visibility: "hidden",
      }}
      title="Google Tag Manager"
    />
  </noscript>

  <NextIntlClientProvider messages={messages}>
    {children}
    <Chatbot />
  </NextIntlClientProvider>

</body>

      </body>
    </html>
  );
}
