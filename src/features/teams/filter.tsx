import { useState } from "react";
import { Command } from "cmdk";
import { Check, Search } from "lucide-react";
import { Button } from "@/components/ui/controls";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

type Props = {
  label: string;
  value: string;
  options: Record<string, string>;
  onChange: (value: string) => void;
};
export function Filter({ label, value, options, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const all = "All " + label + "s";
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          aria-label={label + ", " + (options[value] ?? all)}
          className="h-11 w-full justify-between bg-white border border-[#aebecd] pl-[15px] pr-5 font-normal text-[15px] text-ink hover:bg-white hover:border-muted"
        >
          <span className="truncate">{options[value] ?? all}</span>
          <span aria-hidden className="chevron" />
        </Button>
      </PopoverTrigger>
      <PopoverContent aria-label={"Filter by " + label}>
        <Command label={label} className="text-sm">
          <div className="flex items-center gap-2 border-b border-rule px-3">
            <Search size={16} aria-hidden />
            <Command.Input
              placeholder={"Find " + label}
              className="min-w-0 w-full h-11"
            />
          </div>
          <Command.List className="max-h-60 overflow-y-auto p-1">
            <Command.Empty className="p-3">No matches</Command.Empty>
            {Object.entries({ "": all, ...options }).map(([key, name]) => (
              <Command.Item
                key={key}
                value={name + " " + key}
                onSelect={() => {
                  onChange(key);
                  setOpen(false);
                }}
                className="flex items-center justify-between px-3 min-h-10 cursor-pointer data-[selected=true]:bg-[#e3edf9]"
              >
                {name}
                {value === key && <Check size={16} aria-hidden />}
              </Command.Item>
            ))}
          </Command.List>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
