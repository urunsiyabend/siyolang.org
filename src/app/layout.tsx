import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://siyolang.org"),
  title: "Siyo — A modern compiled language for the JVM",
  description: "Siyo is a compiled language for the JVM with actors, channels, closures, pattern matching, and native Java interop.",
  keywords: ["Siyo", "programming language", "JVM", "compiler", "actors", "channels", "Java interop"],
  authors: [{ name: "Siyabend Ürün", url: "https://github.com/urunsiyabend" }],
  openGraph: {
    title: "Siyo — Modern code. JVM power.",
    description: "A compiled language with actors, channels, and native Java interop.",
    url: "https://siyolang.org",
    siteName: "Siyo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Siyo — Modern code. JVM power.",
    description: "A compiled language with actors, channels, and native Java interop.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
