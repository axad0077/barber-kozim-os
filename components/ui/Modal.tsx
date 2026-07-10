"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";

type ModalProps = {
  open: boolean;
  title: string;
  closeLabel: string;
  children: ReactNode;
  onClose(): void;
};

export function Modal({ open, title, closeLabel, children, onClose }: ModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-end bg-black/45 sm:place-items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          onClose();
        }
      }}
    >
      <div className="max-h-[92vh] w-full overflow-auto rounded-t-2xl bg-[#fffaf3] p-5 shadow-2xl sm:max-w-2xl sm:rounded-2xl">
        <div className="flex items-center justify-between gap-4">
          <h2 id="modal-title" className="text-2xl font-black text-[#171513]">
            {title}
          </h2>
          <Button tone="ghost" onClick={onClose} aria-label={closeLabel}>
            <span className="sr-only">{closeLabel}</span>
            ×
          </Button>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}
