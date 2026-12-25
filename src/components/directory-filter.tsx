import * as Select from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";

type Props = {
  label: string;
  value: string;
  options: Record<string, string>;
  onChange: (value: string) => void;
};
export function Filter({ label, value, options, onChange }: Props) {
  const choices = { all: label === "country" ? "All countries" : `All ${label}s`, ...options };
  return (
    <Select.Root
      value={value || "all"}
      onValueChange={(key) => onChange(key === "all" ? "" : key)}
    >
      <Select.Trigger aria-label={label} className="team-filter">
        <Select.Value />
        <Select.Icon asChild>
          <ChevronDown size={16} aria-hidden />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Content
          position="popper"
          align="start"
          sideOffset={5}
          collisionPadding={12}
          className="team-filter-menu"
        >
          <Select.Viewport className="p-1">
            {Object.entries(choices).map(([key, name]) => (
              <Select.Item key={key} value={key} className="team-filter-option">
                <Select.ItemText>{name}</Select.ItemText>
                <Select.ItemIndicator>
                  <Check size={16} aria-hidden />
                </Select.ItemIndicator>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}
