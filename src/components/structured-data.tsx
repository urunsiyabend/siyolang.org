const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://siyolang.org/#website",
      name: "Siyo Programming Language",
      url: "https://siyolang.org/",
      description:
        "The official website for Siyo, a compiled JVM programming language with actors, channels, structured concurrency, and native Java interoperability.",
      inLanguage: "en",
      creator: { "@id": "https://siyolang.org/#creator" },
    },
    {
      "@type": "SoftwareSourceCode",
      "@id": "https://siyolang.org/#source",
      name: "Siyo Programming Language",
      description:
        "A compiled programming language that emits JVM bytecode and provides actors, Go-style channels, structured concurrency, and native Java interoperability.",
      url: "https://siyolang.org/",
      codeRepository: "https://github.com/urunsiyabend/SiyoCompiler",
      programmingLanguage: ["Java", "Rust"],
      runtimePlatform: "Java Virtual Machine (JVM)",
      author: { "@id": "https://siyolang.org/#creator" },
      dateModified: "2026-08-24",
      keywords: ["JVM", "programming language", "actors", "channels", "structured concurrency", "Java interop"],
    },
    {
      "@type": "Person",
      "@id": "https://siyolang.org/#creator",
      name: "Siyabend Ürün",
      url: "https://urunsiyabend.com/about",
      sameAs: ["https://github.com/urunsiyabend"],
      jobTitle: "Software Engineer",
      knowsAbout: ["Compilers", "Programming languages", "JVM", "Concurrent systems", "Databases"],
    },
  ],
};

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
    />
  );
}
