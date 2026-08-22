/* eslint-disable jsx-a11y/aria-unsupported-elements */
import "./globals.css";
import LayoutComponent from "@/components/LayoutComponent";
import AppThemeProvider, { THEME_COOKIE_KEY } from "@/context/ThemeProvider";
import { cookies } from "next/headers";

export const metadata = {
  title: "Qubartech | Enterprise AI Solutions & Software Engineering",
  description: `QubarTech is an Enterprise AI Solutions and Intelligent Software Engineering company. We design and build Autonomous AI Agents, Enterprise RAG, Custom LLMs, and high-performance Web & Mobile applications.`,
  author: "Qubartech",
  publisher: "Qubartech",
  applicationName: "Qubartech",
  keywords: [
    "enterprise AI solutions",
    "autonomous AI agents",
    "enterprise RAG systems",
    "custom LLM fine-tuning",
    "AI software development",
    "machine learning engineering",
    "software development company",
    "web development agency",
    "mobile app development",
    "custom software solutions",
    "IT services Bangladesh",
    "digital transformation",
  ],
  icons: {
    icon: [
      {
        href: "/favicon.ico",
        url: "/favicon.ico",
      },
      {
        sizes: "16x16",
        href: "/favicon/favicon-16x16.png",
        url: "/favicon/favicon-16x16.png",
      },
      {
        sizes: "32x32",
        href: "/favicon/favicon-32x32.png",
        url: "/favicon/favicon-32x32.png",
      },
      {
        sizes: "192x192",
        href: "/favicon/android-chrome-192x192.png",
        url: "/favicon/android-chrome-192x192.png",
      },
      {
        sizes: "512x512",
        href: "/favicon/android-chrome-512x512.png",
        url: "/favicon/android-chrome-512x512.png",
      },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/favicon/apple-touch-icon.png",
        url: "/favicon/apple-touch-icon.png",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: "https://qubartech.com",
  },
  openGraph: {
    title: "Qubartech - Professional Software Development Company",
    description:
      "Leading software development company providing web, mobile, and custom IT solutions.",
    url: "https://qubartech.com",
    siteName: "Qubartech",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://qubartech.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Qubartech - Software Development",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Qubartech - Software Development Company",
    description: "Professional software development and IT solutions",
    creator: "@QubarTech",
    images: ["https://qubartech.com/og-image.png"],
  },
};

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();
  const theme = cookieStore?.get(THEME_COOKIE_KEY)?.value || "dark";
  const initialTheme = theme === "dark" ? "dark" : "light";

  return (
    <html
      className={initialTheme}
      lang="en"
      style={{ colorScheme: initialTheme }}
      suppressHydrationWarning
    >
      <head>
        <link rel="manifest" href="/site.webmanifest" />
        <link rel="canonical" href="https://qubartech.com" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
        <meta name="author" content="Qubartech" />
        <meta name="publisher" content="Qubartech" />
        <meta name="copyright" content="Qubartech" />
        <meta name="revisit-after" content="7 days" />
        <meta
          name="google-site-verification"
          content="KeGYsmT-gRaWpvGnbyqjjx0dyF5hMFJHj5Piue9WcYI"
        />
        <meta name="language" content="English" />
        <meta name="distribution" content="global" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="theme-color" content="#0b1327" />
        <link href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css" rel="stylesheet" />
        <script src="https://unpkg.com/boxicons@2.1.4/dist/boxicons.js" async></script>
        <script src="https://kit.fontawesome.com/b4ed653758.js" aria-hidden="true" async></script>

        {/* JSON-LD Schema Markup */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Qubartech",
              url: "https://qubartech.com",
              logo: "https://qubartech.com/logo.png",
              description:
                "Enterprise AI Solutions and Intelligent Software Engineering company providing Autonomous AI Agents, Enterprise RAG, Custom LLMs, web, mobile, and cloud software.",
              sameAs: [
                "https://twitter.com/QubarTech",
                "https://www.linkedin.com/company/qubartech",
                "https://www.facebook.com/QubarTech",
                "https://www.instagram.com/qubartech",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                contactType: "Customer Support",
                telephone: "+880-161-088-1871",
                email: "info@qubartech.com",
              },
              address: {
                "@type": "PostalAddress",
                addressCountry: "BD",
                addressLocality: "Bangladesh",
              },
            }),
          }}
        />
      </head>

      <body className="relative bg-gray-100 text-gray-900 dark:bg-[#2e3547] dark:text-gray-100 transition-colors">
        <AppThemeProvider>
          <LayoutComponent>{children}</LayoutComponent>
        </AppThemeProvider>

        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WM7R43S8"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
      </body>
    </html>
  );
}
