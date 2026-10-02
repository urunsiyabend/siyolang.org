import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://siyolang.org"),
  title: "Siyo Programming Language | Concurrency on the JVM",
  description: "Siyo is a compiled JVM programming language with generics, interfaces, typed errors, actors, channels, structured concurrency, and native Java interoperability.",
  applicationName: "Siyo",
  category: "developer tools",
  keywords: ["Siyo programming language", "JVM language", "generics", "interfaces", "typed errors", "sum types", "structured concurrency", "actors", "channels", "Java interop", "JVM compiler"],
  authors: [{ name: "Siyabend Ürün", url: "https://urunsiyabend.com/about" }],
  creator: "Siyabend Ürün",
  publisher: "Siyabend Ürün",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: "Siyo Programming Language | Concurrency on the JVM",
    description: "A compiled JVM programming language with generics, interfaces, typed errors, actors, structured concurrency, channels, and native Java interoperability.",
    url: "https://siyolang.org",
    siteName: "Siyo",
    type: "website",
    locale: "en_US",
    images: [{ url: "/siyo-logo.png", width: 512, height: 512, alt: "Siyo programming language logo" }],
  },
  twitter: {
    card: "summary",
    title: "Siyo Programming Language | Concurrency on the JVM",
    description: "A compiled JVM language with generics, interfaces, typed errors, actors, structured concurrency, channels, and Java interoperability.",
    images: ["/siyo-logo.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
