import { ViewTransition, type ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition default="none" enter={{ glass: "glass-panel", default: "none" }}
      exit={{ glass: "glass-panel", default: "none" }}>
      <div className="page-transition-panel">{children}</div>
    </ViewTransition>
  );
}
