"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

type ConfirmDialogProps = {
  open: boolean;
  title: string;
  body: string;
  reasonLabel?: string;
  confirmLabel: string;
  cancelLabel: string;
  tone?: "danger" | "primary";
  onConfirm(reason: string): void;
  onClose(): void;
};

export function ConfirmDialog({
  open,
  title,
  body,
  reasonLabel,
  confirmLabel,
  cancelLabel,
  tone = "primary",
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const [reason, setReason] = useState("");

  return (
    <Modal open={open} title={title} closeLabel={cancelLabel} onClose={onClose}>
      <p className="text-sm leading-6 text-[#5d5548]">{body}</p>
      {reasonLabel ? (
        <label className="mt-4 grid gap-2 text-sm font-bold text-[#5d5548]">
          {reasonLabel}
          <textarea
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            rows={3}
            className="rounded-xl border-[#d7cdbb] bg-white text-[#171513]"
          />
        </label>
      ) : null}
      <div className="mt-5 flex flex-wrap justify-end gap-3">
        <Button tone="secondary" onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button
          tone={tone === "danger" ? "danger" : "primary"}
          onClick={() => {
            onConfirm(reason);
            setReason("");
          }}
        >
          {confirmLabel}
        </Button>
      </div>
    </Modal>
  );
}
