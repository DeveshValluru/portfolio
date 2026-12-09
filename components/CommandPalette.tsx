"use client";

import { useEffect, useState, type ComponentType } from "react";
import type { Command } from "./PaletteDialog";

export type { Command };

type DialogProps = { commands: Command[]; open: boolean; setOpen: (open: boolean) => void };

const load = () => import("./PaletteDialog").then((m) => m.default);

/**
 * ⌘K / Ctrl+K (or the navbar button, via a "palette:open" event) opens the
 * command menu. Only this listener ships up front; the dialog is a separate
 * chunk fetched when the browser is idle or on first use.
 */
export default function CommandPalette({ commands }: { commands: Command[] }) {
  const [open, setOpen] = useState(false);
  const [Dialog, setDialog] = useState<ComponentType<DialogProps> | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpen);
    const idle = window.setTimeout(load, 2500);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpen);
      window.clearTimeout(idle);
    };
  }, []);

  useEffect(() => {
    if (open && !Dialog) void load().then((C) => setDialog(() => C));
  }, [open, Dialog]);

  return Dialog ? <Dialog commands={commands} open={open} setOpen={setOpen} /> : null;
}
