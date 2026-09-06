"use client";

import { Check, Copy, Play } from "lucide-react";
import { useState } from "react";

const examples = {
  "Sum types": {
    filename: "result.siyo",
    code: `type Result = Ok(int) | Err(string)

fn describe(result: Result) -> string {
    match result {
        Ok(value) => "value: " + toString(value),
        Err(message) => "error: " + message,
    }
}

fn main() {
    println(describe(Ok(42)))
}`,
  },
  Actors: {
    filename: "counter.siyo",
    code: `actor Counter { value: int }

impl Counter {
    fn increment(self) -> int {
        self.value += 1
        self.value
    }
}

mut counter = spawn Counter { value: 0 }
println(toString(counter.increment()))`,
  },
  Channels: {
    filename: "workers.siyo",
    code: `imut results = channel(10)

scope {
    spawn {
        for i in range(0, 100) {
            results.send(i * i)
        }
        results.close()
    }

    spawn {
        for value in results {
            println(toString(value))
        }
    }
}`,
  },
  "Java interop": {
    filename: "database.siyo",
    code: `import java "java.sql.DriverManager"

fn connect(path: string) {
    mut db = DriverManager.getConnection(
        "jdbc:sqlite:" + path
    )

    mut statement = db.createStatement()
    statement.execute(
        "CREATE TABLE IF NOT EXISTS notes"
    )
    db.close()
}`,
  },
};

type ExampleName = keyof typeof examples;

export function CodeShowcase() {
  const [active, setActive] = useState<ExampleName>("Sum types");
  const [copied, setCopied] = useState(false);
  const example = examples[active];

  async function copyCode() {
    await navigator.clipboard.writeText(example.code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="showcase-wrap">
      <div className="code-tabs" role="tablist" aria-label="Siyo code examples">
        {(Object.keys(examples) as ExampleName[]).map((name) => (
          <button type="button" role="tab" aria-selected={active === name} className={active === name ? "active" : ""} onClick={() => setActive(name)} key={name}>
            {name}
          </button>
        ))}
      </div>
      <div className="code-window showcase-code">
        <div className="code-titlebar dark-titlebar">
          <div className="file-title"><span>S</span>{example.filename}</div>
          <button className="copy-icon" type="button" onClick={copyCode} aria-label="Copy code">
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>
        <pre><code>{example.code}</code></pre>
        <div className="run-bar"><Play size={14} fill="currentColor" /> siyoc run {example.filename}</div>
      </div>
    </div>
  );
}
