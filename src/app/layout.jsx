/* eslint-disable jsx-a11y/aria-unsupported-elements */
import "./globals.css";
import LayoutComponent from "@/components/LayoutComponent";
import AppThemeProvider, { THEME_COOKIE_KEY } from "@/context/ThemeProvider";
import { cookies } from "next/headers";

export const metadata = {
  metadataBase: new URL("https://qubartech.com"),
  title: {
    default: "Qubartech | Next-Gen AI Startup & Intelligent Systems Engineering",
    template: "%s | Qubartech",
  },
  description:
    "QubarTech is a fast-paced AI engineering startup. We help founders and businesses build and launch Autonomous AI Agents, Enterprise RAG, Custom LLMs, and high-performance Web & Mobile applications in weeks.",
  applicationName: "Qubartech",
  authors: [{ name: "Qubartech Team", url: "https://qubartech.com" }],
  creator: "Qubartech",
  publisher: "Qubartech",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  keywords: [
    "Qubartech",
    "Autonomous AI Agents",
    "Enterprise RAG Systems",
    "AI Startup Development",
    "Custom LLM Fine-Tuning",
    "Software Engineering Agency",
    "Next.js Development",
    "Full-Stack Web Development",
    "Mobile App Development",
    "Android App Development",
    "AI Software Solutions",
    "Machine Learning Engineering",
    "Digital Transformation",
    "Tech Startup Bangladesh",
    "Cloud Architecture",
  ],
  icons: {
    icon: [
      { href: "/favicon.ico", url: "/favicon.ico" },
      { sizes: "16x16", href: "/favicon/favicon-16x16.png", url: "/favicon/favicon-16x16.png" },
      { sizes: "32x32", href: "/favicon/favicon-32x32.png", url: "/favicon/favicon-32x32.png" },
      { sizes: "192x192", href: "/favicon/android-chrome-192x192.png", url: "/favicon/android-chrome-192x192.png" },
      { sizes: "512x512", href: "/favicon/android-chrome-512x512.png", url: "/favicon/android-chrome-512x512.png" },
    ],
    apple: [
      { rel: "apple-touch-icon", sizes: "180x180", href: "/favicon/apple-touch-icon.png", url: "/favicon/apple-touch-icon.png" },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://qubartech.com",
  },
  openGraph: {
    title: "Qubartech | Next-Gen AI Startup & Intelligent Systems Engineering",
    description:
      "Design, build, and deploy production AI agents, zero-hallucination RAG, and AI-native applications that launch fast.",
    url: "https://qubartech.com",
    siteName: "Qubartech",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://qubartech.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Qubartech - AI & Software Engineering Startup",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Qubartech | Next-Gen AI Startup & Intelligent Systems Engineering",
    description:
      "Autonomous AI Agents, Enterprise RAG, and high-performance Web & Mobile Software Engineering.",
    creator: "@QubarTech",
    site: "@QubarTech",
    images: ["https://qubartech.com/og-image.png"],
  },
  category: "technology",
};

export default async function RootLayout({ children }) {
  const cookieStore = await cookies();
  const theme = cookieStore?.get(THEME_COOKIE_KEY)?.value || "dark";
  const initialTheme = theme === "dark" ? "dark" : "light";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://qubartech.com/#organization",
        name: "Qubartech",
        alternateName: ["QubarTech", "Qubar Tech"],
        url: "https://qubartech.com",
        logo: {
          "@type": "ImageObject",
          url: "https://qubartech.com/logo.png",
          caption: "Qubartech Logo",
        },
        image: "https://qubartech.com/og-image.png",
        description:
          "Next-Gen AI and Modern Software Engineering Startup specializing in Autonomous AI Agents, Enterprise RAG, and Custom Web & Mobile Solutions.",
        foundingDate: "2023",
        founders: [
          {
            "@type": "Person",
            name: "Tahir Ahmad",
            jobTitle: "Co-Founder / Full-Stack Engineer",
            url: "https://tahirahmad.qubartech.com/",
            sameAs: [
              "https://github.com/TahirAhmad01",
              "https://www.linkedin.com/in/tahirahmad01/",
              "https://x.com/TahirAhmad01",
            ],
          },
          {
            "@type": "Person",
            name: "Rafiul Islam",
            jobTitle: "Co-Founder / Mobile Engineer",
            url: "https://rafiul.qubartech.com/",
            sameAs: [
              "https://github.com/rafiul587",
              "https://www.linkedin.com/in/rafi1357/",
            ],
          },
          {
            "@type": "Person",
            name: "Rakibul Islam",
            jobTitle: "Co-Founder / Web Engineer",
            sameAs: [
              "https://github.com/rakib-587",
              "https://www.linkedin.com/in/rakibul-islam-b439a8226/",
            ],
          },
        ],
        sameAs: [
          "https://twitter.com/QubarTech",
          "https://www.linkedin.com/company/qubartech",
          "https://www.facebook.com/QubarTech",
          "https://github.com/Qubartech",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+880-161-088-1871",
          contactType: "Customer Support",
          email: "info@qubartech.com",
          availableLanguage: ["English", "Bengali"],
        },
        address: {
          "@type": "PostalAddress",
          addressCountry: "BD",
          addressLocality: "Dhaka",
        },
        knowsAbout: [
          "Autonomous AI Agents",
          "Enterprise RAG Systems",
          "Artificial Intelligence",
          "Machine Learning",
          "Next.js Development",
          "Full Stack Web Engineering",
          "Mobile Application Engineering",
          "Cloud Software Architecture",
        ],
      },
      {
        "@type": "WebSite",
        "@id": "https://qubartech.com/#website",
        url: "https://qubartech.com",
        name: "Qubartech",
        publisher: {
          "@id": "https://qubartech.com/#organization",
        },
        inLanguage: "en-US",
        potentialAction: {
          "@type": "SearchAction",
          target: "https://qubartech.com/products?search={search_term_string}",
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };

  return (
    <html
      className={initialTheme}
      lang="en"
      style={{ colorScheme: initialTheme }}
      suppressHydrationWarning
    >
      <head>
        <link rel="manifest" href="/site.webmanifest" />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
        <meta name="author" content="Qubartech" />
        <meta name="publisher" content="Qubartech" />
        <meta name="copyright" content="Qubartech" />
        <meta name="revisit-after" content="3 days" />
        <meta
          name="google-site-verification"
          content="KeGYsmT-gRaWpvGnbyqjjx0dyF5hMFJHj5Piue9WcYI"
        />
        <meta
          name="facebook-domain-verification"
          content="ch0jp5wszdjb9zn01mafob5b6uckw5"
        />
        <meta name="language" content="English" />
        <meta name="distribution" content="global" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="theme-color" content="#0b1327" />
        <link href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css" rel="stylesheet" />
        <script src="https://unpkg.com/boxicons@2.1.4/dist/boxicons.js" async></script>
        <script src="https://kit.fontawesome.com/b4ed653758.js" aria-hidden="true" async></script>

        {/* Global Multi-Entity JSON-LD Schema Graph */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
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
