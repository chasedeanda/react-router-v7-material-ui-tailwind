import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";

export function HeaderPortal({ children }: { children: ReactNode }) {
  const [target, setTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setTarget(document.getElementById("headerPortal"));
  }, []);
  return target ? createPortal(children, target) : null;
}
