"use client";

import { useEffect } from "react";
import { useDemo } from "@/components/demo/DemoProvider";

export function ToastViewport() {
  const { toasts, dismissToast } = useDemo();

  useEffect(() => {
    if (!toasts.length) {
      return;
    }
    const timer = window.setTimeout(() => {
      dismissToast(toasts[0].id);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [dismissToast, toasts]);

  return (
    <div className="fixed right-4 top-4 z-[80] grid w-[calc(100vw-2rem)] max-w-sm gap-2">
      {toasts.map((toast) => (
        <button
          key={toast.id}
          type="button"
          onClick={() => dismissToast(toast.id)}
          className={`rounded-xl border px-4 py-3 text-left text-sm font-bold shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c29a4a] ${
            toast.tone === "error"
              ? "border-[#e5b6aa] bg-[#fff7f5] text-[#8b3228]"
              : toast.tone === "info"
                ? "border-[#d8cfbf] bg-[#fffdf8] text-[#1f2937]"
                : "border-[#b9dcc6] bg-[#f3fff6] text-[#1f6b49]"
          }`}
        >
          {toast.message}
        </button>
      ))}
    </div>
  );
}
