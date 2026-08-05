import type { ReactNode } from "react";

interface CalloutProps {
  children: ReactNode;
}

export function Callout({ children }: CalloutProps) {
  return (
    <aside className="my-8 rounded-xl border bg-muted/50 p-5 text-sm leading-7">
      {children}
    </aside>
  );
}