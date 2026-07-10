import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  tone?: "primary" | "secondary" | "danger" | "ghost" | "brass";
};

export function Button({ children, tone = "secondary", className = "", disabled, ...props }: ButtonProps) {
  const toneClass = {
    primary: "bg-[#151412] text-[#fffaf0] hover:bg-[#2a2722] active:bg-[#050505]",
    secondary: "border border-[#d7cdbb] bg-[#fffaf3] text-[#292620] hover:bg-[#f1eadc] active:bg-[#e8ddca]",
    danger: "border border-[#d99a8c] bg-[#fff7f5] text-[#8b3228] hover:bg-[#f5ded8]",
    ghost: "text-[#5d5548] hover:bg-[#eee5d5]",
    brass: "bg-[#c29a4a] text-[#171513] hover:bg-[#d4ad5d] active:bg-[#a87f32]",
  }[tone];

  return (
    <button
      type="button"
      disabled={disabled}
      className={`min-h-11 rounded-xl px-4 text-sm font-extrabold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c29a4a] disabled:cursor-not-allowed disabled:opacity-45 ${toneClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
