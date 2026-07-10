type SearchInputProps = {
  label: string;
  value: string;
  placeholder: string;
  onChange(value: string): void;
};

export function SearchInput({ label, value, placeholder, onChange }: SearchInputProps) {
  return (
    <label className="grid gap-2 text-sm font-bold text-[#5d5548]">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="min-h-12 rounded-xl border-[#d7cdbb] bg-white text-[#171513] focus:border-[#c29a4a] focus:ring-[#c29a4a]"
      />
    </label>
  );
}
