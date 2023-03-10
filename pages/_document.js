import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html className="light">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="shortcut icon"
          sizes="16x16"
          href="/favicon/favicon-16x16.ico"
        />
        <link
          rel="shortcut icon"
          sizes="32x32"
          href="/favicon/favicon-32x32.ico"
        />
        <link
          rel="shortcut icon"
          sizes="192x192"
          href="/favicon/android-chrome-192x192.ico"
        />
        <link
          rel="shortcut icon"
          sizes="512x512"
          href="/favicon/android-chrome-512x512.ico"
        />
        <link
          rel="apple-touch-icon"
          sizes="apple-touch-icon"
          href="/favicon/apple-touch-icon.ico"
        />
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <meta name="author" content="Qubartech" />
        <meta name="description" content="QubarTech is a tech farm company" />
        <meta
          name="keywords"
          content="Qubartech, tech, tech company, technology"
        />
        <script
          src="https://kit.fontawesome.com/f70f4c2534.js"
          crossOrigin="anonymous"
          async
        ></script>
        <script
          src="https://unpkg.com/boxicons@2.1.4/dist/boxicons.js"
          async
        ></script>
        <script
          src="https://cdn.jsdelivr.net/gh/alpinejs/alpine@v2.x.x/dist/alpine.min.js"
          async
        ></script>
        <link
          href="https://unpkg.com/boxicons@2.1.4/css/boxicons.min.css"
          rel="stylesheet"
        ></link>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/MaterialDesign-Webfont/3.6.95/css/materialdesignicons.css"
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
