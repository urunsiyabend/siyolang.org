"use client";

import { Check, Copy, Play } from "lucide-react";
import { useState } from "react";

const examples = {
  Generics: {
    filename: "generics.siyo",
    code: `type Maybe<T> = Just(T) | Nothing

fn identity<T>(value: T) -> T { value }

fn describe(value: Maybe<int>) -> string {
    match value {
        Just(n) => "number: " + toString(n),
        Nothing => "no number",
    }
}

fn main() {
    imut counts: Map<string, int> = {"visits": 7}
    println(toString(identity(counts["visits"]) + 1))
    println(describe(Just(42)))
}`,
  },
  Interfaces: {
    filename: "interfaces.siyo",
    code: `interface Named {
    fn name() -> string
}

struct User { label: string }

impl Named for User {
    fn name(self) -> string { self.label }
}

fn welcome(value: Named) -> string {
    "Welcome, " + value.name()
}

fn main() {
    println(welcome(User { label: "Siyo" }))
}`,
  },
  "Typed errors": {
    filename: "errors.siyo",
    code: `type Failure = Missing(int) | Rejected(string)

fn lookup(id: int) -> string {
    if id < 0 { throw Missing(id) }
    "item " + toString(id)
}

fn main() {
    try {
        println(lookup(-1))
    } catch reason: Failure {
        println(match reason {
            Missing(id) => "missing id: " + toString(id),
            Rejected(message) => message,
        })
    }
}`,
  },
  Modules: {
    filename: "modules.siyo",
    code: `import "std/math" as numbers

// Export this function, keep clean() private.
pub fn greeting(name: string) -> string {
    "Hello, " + clean(name)
}

fn clean(value: string) -> string {
    value.trim().toUpper()
}

fn main() {
    println(greeting("  siyo  "))
    println(toString(numbers.abs(-12)))
}`,
  },
  JSON: {
    filename: "tasks.siyo",
    code: `import "std/json"

struct Task { id: string, deps: Array<string> }

fn taskJson(t: Task) -> map {
    {"id": t.id, "deps": t.deps}
}

fn main() {
    mut tasks: Array<Task> = []
    push(tasks, Task { id: "build", deps: ["fetch"] })
    println("deps: \${tasks[0].deps}")
    println(json.stringify(taskJson(tasks[0])))

    match json.parseValue("[1, 2, 3]") {
        Document(v) => println("parsed " + typeOf(v)),
        Malformed(why) => println(why),
    }
}`,
  },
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
    fn new() -> Counter { Counter { value: 0 } }

    fn increment(self) -> int {
        self.value += 1
        self.value
    }
}

fn main() {
    mut counter = spawn Counter.new()
    println(toString(counter.increment()))
}`,
  },
  Channels: {
    filename: "workers.siyo",
    code: `fn main() {
    imut results = channel(10)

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
    }
}`,
  },
  "Java interop": {
    filename: "pipeline.siyo",
    code: `import java "java.util.ArrayDeque"
import java "java.lang.StringBuilder"

fn main() {
    mut steps = ArrayDeque.new()
    steps.add("parse")
    steps.add("plan")
    steps.add("run")

    mut out = StringBuilder.new()
    while !steps.isEmpty() {
        out.append(steps.poll())
        if !steps.isEmpty() { out.append(" -> ") }
    }
    println(out.toString())
}`,
  },
};

type ExampleName = keyof typeof examples;

export function CodeShowcase() {
  const [active, setActive] = useState<ExampleName>("Generics");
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
