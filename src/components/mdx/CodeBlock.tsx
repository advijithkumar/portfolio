import type { ReactNode } from "react";

interface CodeBlockProps {
  children: ReactNode;
  language?: string;
}

export function CodeBlock({
  children,
  language,
}: CodeBlockProps) {
  return (
    <div className="my-8 overflow-hidden rounded-xl border bg-zinc-950">
      {language && (
        <div className="border-b px-4 py-2 text-xs text-zinc-400">
          {language}
        </div>
      )}

      <pre className="overflow-x-auto p-5 text-sm leading-7 text-zinc-100">
        <code>{children}</code>
      </pre>
    </div>
  );
}