"use client";

import { Check, Copy, Terminal } from "lucide-react";
import { useState } from "react";

const installCommand = "curl -fsSL https://raw.githubusercontent.com/urunsiyabend/SiyoCompiler/master/install.sh | sh";

export function CopyCommand() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(installCommand);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <div className="install-command">
      <Terminal size={17} />
      <code><span>curl</span> -fsSL siyolang.org/install | sh</code>
      <button type="button" onClick={copy} aria-label="Copy full install command">
        {copied ? <Check size={17} /> : <Copy size={17} />}
      </button>
    </div>
  );
}
