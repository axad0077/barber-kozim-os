import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

type BaseProps = {
  label: string;
  children?: ReactNode;
};

type InputProps = BaseProps & InputHTMLAttributes<HTMLInputElement> & { as?: "input" };
type SelectProps = BaseProps & SelectHTMLAttributes<HTMLSelectElement> & { as: "select" };
type TextareaProps = BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { as: "textarea" };

export function FormField(props: InputProps | SelectProps | TextareaProps) {
  const { label } = props;
  const fieldClass = "min-h-12 rounded-xl border-[#d7cdbb] bg-white text-[#171513] focus:border-[#c29a4a] focus:ring-[#c29a4a]";

  return (
    <label className="grid gap-2 text-sm font-bold text-[#5d5548]">
      {label}
      {props.as === "select" ? (
        <select {...props} className={`${fieldClass} ${props.className ?? ""}`}>
          {props.children}
        </select>
      ) : props.as === "textarea" ? (
        <textarea {...props} className={`${fieldClass} ${props.className ?? ""}`} />
      ) : (
        <input {...props} className={`${fieldClass} ${props.className ?? ""}`} />
      )}
    </label>
  );
}
