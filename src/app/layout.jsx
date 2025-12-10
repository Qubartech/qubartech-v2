/* eslint-disable jsx-a11y/aria-unsupported-elements */
import "@/assets/css/global.scss";
import LayoutComponent from "@/components/LayoutComponent";
import AppThemeProvider, { THEME_COOKIE_KEY } from "@/context/ThemeProvider";
import { cookies } from "next/headers";

export const metadata = {
  title: "Qubartech",
  description: `QubarTech is a software development company based in Bangladesh run by a team of developers with the goal of providing the best software solutions for individuals or businesses. We are dedicated and focused on developing the best quality and robust software for our local and international clients. `,
  author: `Qubartech`,
  keywords: [
    `Qubartech, tech, tech company, technology, software, software development, software company, software development company, web development, web development company, mobile app development, mobile app development company, web design, web design company, web design and development, web design and development company, web design and development agency, web design agency, web development agency, mobile app development agency, mobile app development agency, software development agency, software development agency, software development company in bangladesh, web development company in bangladesh, mobile app development company in bangladesh, web design company in bangladesh, web design and development company in bangladesh, web design and development agency in bangladesh, web design agency in bangladesh, web development agency in bangladesh, mobile app development agency in bangladesh, mobile app development agency in bangladesh, software development agency in bangladesh, software development agency in bangladesh`,
  ],
  icons: {
    icon: [
      {
        href: "/favicon.ico",
        url: "/favicon.ico",
      },
      {
        sizes: "16x16",
        href: "/favicon.ico",
        url: "/favicon.ico",
      },
      {
        sizes: "32x32",
        href: "/favicon.ico",
        url: "/favicon.ico",
      },
      {
        sizes: "192x192",
        href: "/favicon.ico",
        url: "/favicon.ico",
      },
      {
        sizes: "512x512",
        href: "/favicon.ico",
        url: "/favicon.ico",
      },
      {
        rel: "apple-touch-icon",
        sizes: "apple-touch-icon",
        href: "/favicon.ico",
        url: "/favicon.ico",
      },
    ],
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
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
        <meta name="author" content={`Qubartech ${process.env.name}`} />
        <meta
          name="google-site-verification"
          content="KeGYsmT-gRaWpvGnbyqjjx0dyF5hMFJHj5Piue9WcYI"
        />
        <title>Qubartech - Software Company</title>
        <link
          href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
          rel="stylesheet"
        />
        <script
          src="https://unpkg.com/boxicons@2.1.4/dist/boxicons.js"
          async
        ></script>
        <script
          src="https://kit.fontawesome.com/b4ed653758.js"
          aria-hidden
          async
        ></script>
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
