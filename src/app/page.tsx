import {
  ArrowRight,
  Blocks,
  Box,
  Braces,
  Check,
  ChevronRight,
  CircleDot,
  CodeXml,
  Cpu,
  Database,
  ExternalLink,
  Layers3,
  Network,
  PackageCheck,
  Play,
  RadioTower,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { CodeShowcase } from "@/components/code-showcase";
import { CopyCommand } from "@/components/copy-command";
import { StructuredData } from "@/components/structured-data";

const githubUrl = "https://github.com/urunsiyabend/SiyoCompiler";
const latestVersion = "0.9.0";
const releaseUrl = `${githubUrl}/releases/tag/v${latestVersion}`;
const sourceUrl = `${githubUrl}/tree/v${latestVersion}`;

const recentReleases = [
  {
    version: "0.7.0",
    date: "September 23, 2026",
    publishedAt: "2026-09-23",
    title: "Types cross new boundaries.",
    text: "Generic containers and functions, checked interfaces, typed errors, explicit exports, and import aliases expand what programs can express.",
    tests: "2,184 tests",
  },
  {
    version: "0.8.0",
    date: "October 8, 2026",
    publishedAt: "2026-10-08",
    title: "The backends agree again.",
    text: "Writing LogScope, a real log CLI, exposed silent compiled-versus-interpreted differences. Module initialisation, lambdas, JSON output, and unknown fields were fixed.",
    tests: "2,243 tests",
  },
  {
    version: "0.9.0",
    date: "November 5, 2026",
    publishedAt: "2026-11-05",
    title: "A second real program, fixed.",
    text: "TaskFlow, a dependency planner, found interpreter answers that were silently wrong. Recursion, captures, declared types, and JSON parsing were fixed.",
    tests: "2,743 tests",
  },
];

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .7C5.7.7.7 5.8.7 12.2c0 5.1 3.3 9.5 7.8 11 .6.1.8-.3.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.4-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.3 1 .1-.8.4-1.3.8-1.6-2.5-.3-5.2-1.3-5.2-5.7 0-1.3.4-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.2 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6a11.6 11.6 0 0 0 7.8-11C23.3 5.8 18.3.7 12 .7Z" />
    </svg>
  );
}

const features = [
  {
    icon: RadioTower,
    number: "01",
    eyebrow: "Actor native",
    title: "Concurrency that reads like your intent.",
    text: "Actors, channels, and structured scopes are built into the language from the start.",
    accent: "violet",
  },
  {
    icon: Cpu,
    number: "02",
    eyebrow: "JVM powered",
    title: "Bytecode, directly. No translation layer.",
    text: "Siyo emits standard JVM bytecode and runs beside Java and Kotlin with access to the full ecosystem.",
    accent: "orange",
  },
  {
    icon: CodeXml,
    number: "03",
    eyebrow: "Built to express",
    title: "Modern ideas, without ceremony.",
    text: "Generics, checked interfaces, typed errors, and exhaustive pattern matching in one compact syntax.",
    accent: "lime",
  },
];

const languageFeatures = [
  { icon: Braces, label: "Pattern matching" },
  { icon: Box, label: "Generic sum types" },
  { icon: Layers3, label: "Interfaces" },
  { icon: ShieldCheck, label: "Typed errors" },
  { icon: PackageCheck, label: "Module exports" },
  { icon: Workflow, label: "Closures" },
  { icon: RadioTower, label: "Actors" },
  { icon: Network, label: "Channels" },
  { icon: Blocks, label: "Java interop" },
];

export default function Home() {
  return (
    <main>
      <StructuredData />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Siyo home">
          <span className="brand-mark" aria-hidden="true"><Image src="/siyo-logo.png" alt="" width={34} height={34} priority /></span>
          <span>SIYO</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#why-siyo">Why Siyo</a>
          <a href="#releases">Releases</a>
          <a href="#language">Language</a>
          <a href="#architecture">How it works</a>
          <a href={`${githubUrl}/blob/master/GRAMMAR.md`}>Docs</a>
        </nav>
        <a className="github-pill" href={githubUrl} target="_blank" rel="noreferrer">
          <GithubIcon size={17} /><span>GitHub</span>
        </a>
      </header>

      <section className="hero" id="top">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-copy">
          <a className="release-pill" href={releaseUrl}>
            <span className="release-dot" />{`Siyo ${latestVersion} is out`}<ChevronRight size={14} />
          </a>
          <h1>Concurrency on the JVM.<span>By Design.</span></h1>
          <p className="hero-lede">
            <strong>Safe and simple by default.</strong> Siyo is a compiled language with actors, channels, and native Java interop.
            Familiar enough to start today. Different enough to enjoy it.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#install">Get started<ArrowRight size={18} /></a>
            <a className="button button-secondary" href={githubUrl} target="_blank" rel="noreferrer">
              <GithubIcon size={18} />Explore the source
            </a>
          </div>
          <div className="hero-note"><ShieldCheck size={17} />Bundled runtime · No Java installation required</div>
        </div>

        <div className="hero-code-wrap" aria-label="Siyo actor example">
          <div className="orbit orbit-one" aria-hidden="true" />
          <div className="orbit orbit-two" aria-hidden="true" />
          <div className="code-window hero-code">
            <div className="code-titlebar">
              <div className="traffic-lights" aria-hidden="true"><span /><span /><span /></div>
              <span>store.siyo</span><span className="code-badge">SIYO</span>
            </div>
            <pre><code>
              <span className="line"><span className="kw">actor</span> <span className="type">Store</span> {`{ data: map }`}</span>
              <span className="line"> </span>
              <span className="line"><span className="kw">impl</span> <span className="type">Store</span> {`{`}</span>
              <span className="line indent"><span className="kw">fn</span> <span className="fn">new</span>() -&gt; <span className="type">Store</span> {`{`}</span>
              <span className="line indent-2"><span className="type">Store</span> {`{ data: `}<span className="fn">map</span>() {`}`}</span>
              <span className="line indent">{`}`}</span>
              <span className="line"> </span>
              <span className="line indent"><span className="kw">fn</span> <span className="fn">set</span>(self, key: <span className="type">string</span>,</span>
              <span className="line indent-2">value: <span className="type">string</span>) -&gt; <span className="type">string</span> {`{`}</span>
              <span className="line indent-2">self.data.<span className="fn">set</span>(key, value)</span>
              <span className="line indent-2"><span className="string">&quot;OK&quot;</span></span>
              <span className="line indent">{`}`}</span>
              <span className="line">{`}`}</span>
              <span className="line"> </span>
              <span className="line"><span className="kw">fn</span> <span className="fn">main</span>() {`{`}</span>
              <span className="line indent"><span className="kw">mut</span> store = <span className="kw">spawn</span> Store.<span className="fn">new</span>()</span>
              <span className="line indent"><span className="fn">println</span>(store.<span className="fn">set</span>(<span className="string">&quot;lang&quot;</span>, <span className="string">&quot;siyo&quot;</span>))</span>
              <span className="line">{`}`}</span>
            </code></pre>
            <div className="code-output"><span className="prompt">›</span><span>siyoc run store.siyo</span><span className="output-value">OK</span></div>
          </div>
          <div className="floating-chip chip-compiled"><Zap size={15} fill="currentColor" />Direct bytecode</div>
          <div className="floating-chip chip-java"><span className="java-dot">J</span>Java 21+</div>
        </div>
      </section>

      <section className="proof-strip" aria-label="Siyo project facts">
        <a href={`${sourceUrl}/src/main/java`}><strong>28K+</strong><span>lines of compiler</span></a>
        <a href={`${sourceUrl}/src/test/java`}><strong>2,743</strong><span>automated tests</span></a>
        <a href={`${githubUrl}/blob/v${latestVersion}/src/main/java/codeanalysis/BuiltinFunctions.java`}><strong>42</strong><span>built-in functions</span></a>
        <a href={`${githubUrl}#how-it-works`}><strong>2</strong><span>execution backends</span></a>
      </section>

      <section className="section definition-section" aria-labelledby="what-is-siyo">
        <div className="definition-heading">
          <span className="eyebrow"><Braces size={15} /> In plain terms</span>
          <h2 id="what-is-siyo">What is the Siyo programming language?</h2>
        </div>
        <div className="definition-copy">
          <p>
            Siyo is an experimental programming language that compiles directly to Java Virtual Machine bytecode.
            Its concurrency model combines actors, buffered and unbuffered channels, and structured <code>scope</code> blocks
            that join spawned work automatically. Siyo programs can also call Java constructors, methods, and libraries
            through native interoperability.
          </p>
          <p>
            The compiler shares one frontend from lexing through lowering, then runs code through an ASM bytecode emitter
            or a tree-walking interpreter. Parity tests compare both execution paths. Generic containers, sum types and functions,
            checked interfaces, typed errors, and explicit module exports arrived in 0.7.0. Siyo 0.9.0 fixes what a second real program
            exposed: recursive calls keep their own locals when interpreted, nested functions capture lexically, and declared types hold
            through calls, loops, and empty literals. It targets Java 21 virtual threads and ships with project tooling, Maven dependency resolution,
            and a bundled runtime. The project is source available and experimental.
          </p>
          <div className="definition-links" aria-label="Primary Siyo sources">
            <a href={`${githubUrl}/blob/master/GRAMMAR.md`}>Language grammar <ExternalLink size={14} /></a>
            <a href={`${githubUrl}/blob/master/FUTURE.md`}>Public roadmap <ExternalLink size={14} /></a>
            <a href={releaseUrl}>{`Version ${latestVersion}`} <ExternalLink size={14} /></a>
          </div>
        </div>
      </section>

      <section className="section why-section" id="why-siyo">
        <div className="section-heading split-heading">
          <div><span className="eyebrow"><Sparkles size={15} /> Why Siyo</span><h2>Small language.<br />Serious machinery.</h2></div>
          <p>Designed around the way software is built now: concurrent by default, connected to an enormous ecosystem, and pleasant to read six months later.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article className={`feature-card ${feature.accent}`} key={feature.number}>
                <span className="feature-number">{feature.number}</span><div className="feature-icon"><Icon size={25} /></div>
                <span className="feature-eyebrow">{feature.eyebrow}</span><h3>{feature.title}</h3><p>{feature.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="release-section" id="releases" aria-labelledby="recent-releases-title">
        <div className="section release-inner">
          <div className="section-heading release-heading">
            <div>
              <span className="eyebrow"><PackageCheck size={15} /> Recent releases</span>
              <h2 id="recent-releases-title">Three releases.<br />One sharper language.</h2>
            </div>
            <p>From generics and interfaces to two real programs written in Siyo, each release keeps bytecode and interpreter behavior aligned.</p>
          </div>
          <div className="release-grid">
            {recentReleases.map((release) => (
              <article className={`release-card${release.version === latestVersion ? " release-card-latest" : ""}`} key={release.version}>
                <div className="release-card-meta">
                  <span>v{release.version}</span>
                  <time dateTime={release.publishedAt}>{release.date}</time>
                </div>
                <h3>{release.title}</h3>
                <p>{release.text}</p>
                <div className="release-card-footer">
                  <span>{release.tests}</span>
                  <a href={`${githubUrl}/releases/tag/v${release.version}`} aria-label={`Read Siyo ${release.version} release notes`}>
                    Release notes <ArrowRight size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="language-section" id="language">
        <div className="section language-inner">
          <div className="language-copy">
            <span className="eyebrow eyebrow-light"><Terminal size={15} /> The language</span>
            <h2>Readable on Monday.<br /><em>Powerful on Friday.</em></h2>
            <p>Siyo keeps the syntax compact while giving you real tools for real systems. Model data with generic sum types, accept interface implementations, catch typed errors, or coordinate work with actors and channels.</p>
            <div className="language-feature-list">
              {languageFeatures.map(({ icon: Icon, label }) => <div key={label}><Icon size={18} /><span>{label}</span><Check size={15} /></div>)}
            </div>
          </div>
          <CodeShowcase />
        </div>
        <div className="section release-details">
          <h3>{`New in ${latestVersion}`}</h3>
          <p>Built from what TaskFlow, a multi-module dependency planner written in Siyo, actually hit. It now runs on both backends in the release test suite.</p>
          <ul>
            <li><strong>Interpreter correctness</strong> — a recursive call has locals of its own, <code>break</code> and <code>continue</code> leave a <code>try</code>, and <code>return</code> from a match arm stops there. Recheck recursive code run with <code>siyoc interpret</code>.</li>
            <li><strong>Lexical captures</strong> — closures in closures and functions declared inside functions capture outer locals, and more closure forms now compile.</li>
            <li><strong>Declared types hold</strong> — <code>{"mut tasks: Array<Task> = []"}</code> is accepted, <code>pop</code> returns the element type, generic types survive calls and loops, and a declared <code>long</code> is a long.</li>
            <li><strong>Map literal tail values</strong> — a function can end with a map literal like <code>{'{"id": t.id}'}</code>; <code>{"{ }"}</code> is still an empty block.</li>
            <li><strong>JSON</strong> — <code>json.parseValue</code> reads any document, the parser rejects what RFC 8259 rejects, and a duplicate key is now an error rather than a silent overwrite.</li>
            <li><strong>Small additions</strong> — interpolate arrays, maps, and structs, walk a set with <code>for</code>, check numbers with <code>strings.isInt</code>, and read large files quickly with <code>io.readFile</code>.</li>
          </ul>
          <p><strong>Module visibility is opt-in:</strong> a module that marks nothing exports everything. Its first <code>pub</code> switches it to explicit exports.</p>
          <p><strong>Still experimental:</strong> Recursion depth differs by backend on the default stack, and a <code>try</code> expression inside a larger expression fails verification compiled. Some closure forms still work only when interpreted. Generic structs, interface default methods and bounds, <code>Empty {"{ }"}</code> struct literals, and numeric <code>as</code> are not supported.</p>
          <a className="text-link light-link" href={releaseUrl}>{`Read the ${latestVersion} release notes`} <ArrowRight size={16} /></a>
        </div>
      </section>

      <section className="section architecture-section" id="architecture">
        <div className="section-heading architecture-heading">
          <span className="eyebrow"><Layers3 size={15} /> Under the hood</span>
          <h2>One frontend.<br />Two ways to run.</h2>
          <p>The compiler and interpreter share the same analysis pipeline, so compiled programs and debug runs keep identical semantics.</p>
        </div>
        <div className="pipeline" aria-label="Siyo compiler pipeline">
          {[["01", "Lexer", "Tokens"], ["02", "Parser", "Syntax tree"], ["03", "Binder", "Types & names"], ["04", "Lowerer", "Control flow"]].map(([number, name, detail]) => (
            <div className="pipeline-step" key={number}><span>{number}</span><strong>{name}</strong><small>{detail}</small><ChevronRight className="pipeline-arrow" size={20} /></div>
          ))}
          <div className="pipeline-fork">
            <div><Cpu size={19} /><span><strong>Emitter</strong><small>JVM bytecode</small></span></div>
            <div><Play size={19} /><span><strong>Evaluator</strong><small>Interpreter</small></span></div>
          </div>
        </div>
        <div className="architecture-notes">
          <div><CircleDot size={18} /><span><strong>ASM backend</strong> emits standard .class files</span></div>
          <div><CircleDot size={18} /><span><strong>Virtual threads</strong> power lightweight concurrency</span></div>
          <div><CircleDot size={18} /><span><strong>Parity tests</strong> compare both execution paths</span></div>
        </div>
      </section>

      <section className="install-section" id="install">
        <div className="install-visual" aria-hidden="true">
          <div className="install-ring ring-outer" /><div className="install-ring ring-inner" /><div className="install-logo"><Image src="/siyo-logo.png" alt="" width={132} height={132} /></div>
          <span className="satellite satellite-one"><Database size={17} /></span><span className="satellite satellite-two"><Network size={17} /></span><span className="satellite satellite-three"><Braces size={17} /></span>
        </div>
        <div className="install-copy">
          <span className="eyebrow eyebrow-light"><PackageCheck size={15} /> Start building</span>
          <h2>From zero to running<br />in one command.</h2><p>Install Siyo with its bundled runtime, then create your first project.</p>
          <CopyCommand />
          <div className="install-steps"><span><b>01</b><code>siyoc new my-app</code></span><span><b>02</b><code>cd my-app</code></span><span><b>03</b><code>siyoc run</code></span></div>
          <a className="text-link light-link" href={`${githubUrl}#install`}>Windows and source installation <ArrowRight size={16} /></a>
        </div>
      </section>

      <section className="section ecosystem-section">
        <div className="section-heading centered-heading"><span className="eyebrow"><Blocks size={15} /> One language, wide reach</span><h2>Build past the demo.</h2><p>Siyo already ships with the pieces to explore real applications.</p></div>
        <div className="project-grid">
          <article className="project-card project-large"><span className="project-icon"><Database size={24} /></span><div><span className="project-tag">Actor system</span><h3>SiyoDB</h3><p>An actor-based TCP key-value database built as a multi-file Siyo project.</p></div><a href={`${githubUrl}/tree/master/projects/siyodb`} aria-label="View SiyoDB"><ExternalLink size={19} /></a></article>
          <article className="project-card"><span className="project-icon orange-icon"><Network size={24} /></span><div><span className="project-tag">Networking</span><h3>REST + SQLite</h3><p>Java sockets and JDBC, called natively.</p></div><a href={`${githubUrl}/blob/master/examples/rest_api_v2.siyo`} aria-label="View REST example"><ExternalLink size={19} /></a></article>
          <article className="project-card"><span className="project-icon lime-icon"><Terminal size={24} /></span><div><span className="project-tag">29 examples</span><h3>Learn by running</h3><p>Algorithms, parsers, games, I/O, and more.</p></div><a href={`${githubUrl}/tree/master/examples`} aria-label="View examples"><ExternalLink size={19} /></a></article>
        </div>
      </section>

      <section className="final-cta">
        <div className="cta-noise" aria-hidden="true" /><span className="eyebrow eyebrow-light">Experimental by nature</span>
        <h2>Make something<br /><em>unexpected.</em></h2><p>Siyo is young, public, and ready for curious builders.</p>
        <div className="hero-actions cta-actions"><a className="button button-white" href="#install">Install Siyo <ArrowRight size={18} /></a><a className="button button-ghost" href={`${githubUrl}/issues`} target="_blank" rel="noreferrer">Join the discussion</a></div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top"><span className="brand-mark"><Image src="/siyo-logo.png" alt="" width={34} height={34} /></span><span>SIYO</span></a>
        <p>A modern compiled language for the JVM.</p>
        <div className="footer-links"><a href={`${githubUrl}/blob/master/GRAMMAR.md`}>Documentation</a><a href={`${githubUrl}/releases`}>Releases</a><a href={`${githubUrl}/blob/master/CONTRIBUTING.md`}>Contribute</a><a href={githubUrl}><GithubIcon size={16} /> GitHub</a></div>
        <span className="footer-meta">Created by <a href="https://urunsiyabend.com/about">Siyabend Ürün</a>, compiler and systems engineer · Updated November 2026</span>
      </footer>
    </main>
  );
}
