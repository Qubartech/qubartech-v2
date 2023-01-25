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
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
