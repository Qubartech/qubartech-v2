import { Head, Html, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html className="light">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="shortcut icon" sizes="16x16" href="/favicon.ico" />
        <link rel="shortcut icon" sizes="48x48" href="/favicon.ico" />
        <link rel="shortcut icon" sizes="96x96" href="/favicon.ico" />
        <link rel="shortcut icon" sizes="144x144" href="/favicon.ico" />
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
