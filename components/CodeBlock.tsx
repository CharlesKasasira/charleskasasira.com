import { Children, isValidElement, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "styles/code-block.module.css";

const languageLabels: Record<string, string> = {
  bash: "Bash",
  shell: "Shell",
  sh: "Shell",
  js: "JavaScript",
  javascript: "JavaScript",
  jsx: "JSX",
  ts: "TypeScript",
  typescript: "TypeScript",
  tsx: "TSX",
  css: "CSS",
  html: "HTML",
  xml: "XML",
  json: "JSON",
  yaml: "YAML",
  yml: "YAML",
  sql: "SQL",
  repl: "REPL",
  text: "Plain text",
  plaintext: "Plain text",
};

export default function CodeBlock({ children }: { children: ReactNode }) {
  const codeRef = useRef<HTMLPreElement>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [status, setStatus] = useState<"idle" | "copying" | "copied" | "error">("idle");
  const code = Children.toArray(children)[0];
  const className = isValidElement<{ className?: string }>(code)
    ? code.props.className
    : undefined;
  const language = /(?:^|\s)language-([^\s]+)/.exec(className ?? "")?.[1];
  const label = language ? languageLabels[language] ?? language : "Plain text";

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
  }, []);

  async function copyCode() {
    if (resetTimer.current) clearTimeout(resetTimer.current);
    setStatus("copying");

    try {
      await navigator.clipboard.writeText(codeRef.current?.textContent ?? "");
      setStatus("copied");
      resetTimer.current = setTimeout(() => setStatus("idle"), 2000);
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className={styles.block}>
      <div className={styles.toolbar}>
        <span className={styles.language}>{label}</span>
        <button
          type="button"
          onClick={copyCode}
          disabled={status === "copying"}
          aria-label={`Copy ${label} code`}
          className={styles.copy}
        >
          {status === "copied" ? "Copied!" : status === "error" ? "Try again" : "Copy"}
        </button>
      </div>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- Allow keyboard users to scroll long code lines. */}
      <pre ref={codeRef} className={styles.code} tabIndex={0} aria-label={`${label} code`}>
        {children}
      </pre>
      <span role="status" className={status === "error" ? styles.error : "sr-only"}>
        {status === "copied"
          ? "Code copied to clipboard."
          : status === "error"
            ? "Couldn't copy. Select the code and copy it manually, or try again."
            : ""}
      </span>
    </div>
  );
}
