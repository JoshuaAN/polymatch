type Props = {
  label: string;
  value: string;
  options: Record<string, string>;
  onChange: (value: string) => void;
};
export function Filter({ label, value, options, onChange }: Props) {
  return (
    <div className="relative min-w-0">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full cursor-pointer appearance-none truncate border border-[#aebecd] bg-white pl-[15px] pr-10 text-[15px] font-normal text-ink hover:border-muted"
      >
        <option value="">All {label}s</option>
        {Object.entries(options).map(([key, name]) => (
          <option key={key} value={key}>
            {name}
          </option>
        ))}
      </select>
      <span aria-hidden className="chevron pointer-events-none absolute right-[21px] top-1/2 -translate-y-1/2" />
    </div>
  );
}
