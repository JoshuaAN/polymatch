"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Search, X } from "lucide-react";
import { teams, type Team } from "@/features/teams/sample";
import { events } from "@/features/events/sample";

type Directory = "Teams" | "Events";
type SampleEvent = (typeof events)[number];
const SearchContext = createContext<{
  query: string;
  apply: (value: string) => void;
}>({ query: "", apply: () => {} });
export const useDirectorySearch = () => useContext(SearchContext);
export function SearchScope({ children }: { children: ReactNode }) {
  const [query, apply] = useState("");
  return (
    <SearchContext.Provider value={{ query, apply }}>
      {children}
    </SearchContext.Provider>
  );
}
export function AppliedSearch() {
  const { query, apply } = useDirectorySearch();
  if (!query) return null;
  return (
    <button
      type="button"
      onClick={() => apply("")}
      aria-label={`Clear search for ${query}`}
      className="mb-5 flex max-w-full items-center gap-3 bg-[#e3edf9] text-primary py-2 px-3 text-sm"
    >
      <span className="truncate">Results for “{query}”</span>
      <X size={16} className="shrink-0" aria-hidden />
    </button>
  );
}
export function teamMatches(t: Team, term: string) {
  return (
    String(t.team).includes(term.replace(/^#/, "")) ||
    t.name.toLowerCase().includes(term)
  );
}
export function eventMatches(e: SampleEvent, term: string) {
  return [e.name, e.code, e.location].some((v) =>
    v.toLowerCase().includes(term),
  );
}
export function GlobalSearch({ directory }: { directory?: Directory }) {
  const router = useRouter();
  const { query, apply } = useDirectorySearch();
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [active, setActive] = useState("");
  const [selected, setSelected] = useState<SampleEvent>();

  const term = text.trim().toLowerCase();
  const teamResults = term
    ? teams
        .filter((t) => teamMatches(t, term))
        .sort(
          (a, b) =>
            Number(String(b.team) === term.replace(/^#/, "")) -
            Number(String(a.team) === term.replace(/^#/, "")),
        )
    : teams.slice(0, 3);
  const eventResults = term
    ? events.filter((e) => eventMatches(e, term))
    : events.slice(0, 3);
  const count =
    directory === "Teams" ? teamResults.length : eventResults.length;
  const show = useCallback(() => {
    setActive("");
    setText(query);
    setSelected(undefined);
    setOpen(true);
  }, [query]);
  function close() {
    dialog.current?.close();
    setOpen(false);
  }
  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) close();
        else if (!document.querySelector("dialog[open]")) show();
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [show]);
  useEffect(() => {
    if (!open) return;
    dialog.current?.showModal();
    if (!selected) {
      input.current?.focus();
      input.current?.select();
    } else dialog.current?.querySelector("button")?.focus();
  }, [open, selected]);
  return (
    <>
      <button
        type="button"
        aria-label="Search teams and events"
        aria-keyshortcuts="Meta+k Control+k"
        aria-haspopup="dialog"
        onClick={show}
        className="flex items-center h-10 w-10 justify-center md:justify-between md:w-auto md:mx-[18px] md:mt-[23px] md:px-3 md:bg-[#1a344d] md:border md:border-[#506982] hover:bg-[#24425f] text-sm font-medium"
      >
        <Search size={19} className="md:hidden" aria-hidden />
        <span className="hidden md:block">Search</span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Search teams and events"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="fixed mx-auto mt-[6dvh] sm:mt-[clamp(4dvh,50dvh-194px,30dvh)] w-[min(560px,94vw)] max-h-[90dvh] text-ink bg-white shadow-xl backdrop:bg-[#10233766]"
      >
        {open &&
          (selected ? (
            <div className="p-5">
              <div className="flex justify-between">
                <button
                  className="text-primary text-sm"
                  onClick={() => setSelected(undefined)}
                >
                  Back to search
                </button>
                <button aria-label="Close preview" onClick={close}>
                  <X size={18} />
                </button>
              </div>
              <p className="font-mono text-xs text-muted mt-6">
                2025 · SAMPLE DATA
              </p>
              <h2 className="font-bold text-2xl my-4">{selected.name}</h2>
              <dl>
                {[
                  ["Location", selected.location],
                  ["Dates", selected.dates],
                  ["Status", selected.status],
                ].map(([key, value]) => (
                  <div
                    className="flex justify-between border-t border-rule py-3"
                    key={key}
                  >
                    <dt>{key}</dt>
                    <dd className="font-mono">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : (
            <Command
              label="Search teams and events"
              value={
                active ||
                (teamResults.length
                  ? "team-" + teamResults[0].team
                  : eventResults.length
                    ? "event-" + eventResults[0].code
                    : "")
              }
              onValueChange={setActive}
              shouldFilter={false}
              loop
              className="search-palette"
            >
              <div className="flex items-center px-5 gap-2 h-[60px] focus-within:shadow-[inset_0_-2px_0_#0057ba]">
                <Command.Input
                  ref={input}
                  value={text}
                  onValueChange={(value) => {
                    setActive("");
                    setText(value);
                  }}
                  aria-label="Search teams and events"
                  placeholder="Search teams and events…"
                  className="min-w-0 flex-1 h-full placeholder:text-muted"
                />
                <button
                  onClick={close}
                  aria-label="Close search"
                  className="text-muted text-[13px] py-2"
                >
                  <X size={18} aria-hidden />
                </button>
              </div>
              <Command.List className="overflow-y-auto max-h-[min(56dvh,460px)]">
                {teamResults.length > 0 && (
                  <Command.Group heading="Teams">
                    {teamResults.map((t) => (
                      <Command.Item
                        key={t.team}
                        value={"team-" + t.team}
                        onSelect={() => {
                          close();
                          router.push("/teams/" + t.team);
                        }}
                      >
                        <span className="font-mono text-primary w-[70px] shrink-0">
                          {t.team}
                        </span>
                        {t.name}
                      </Command.Item>
                    ))}
                  </Command.Group>
                )}
                {eventResults.length > 0 && (
                  <Command.Group heading="Events">
                    {eventResults.map((e) => (
                      <Command.Item
                        key={e.code}
                        value={"event-" + e.code}
                        onSelect={() => setSelected(e)}
                        className="justify-between gap-4"
                      >
                        <span className="font-semibold">{e.name}</span>
                        <span className="text-muted text-right">
                          {e.location}
                        </span>
                      </Command.Item>
                    ))}
                  </Command.Group>
                )}
                {term && directory && count > 0 && (
                  <Command.Item
                    value="filter"
                    onSelect={() => {
                      apply(text.trim());
                      close();
                    }}
                    className="sticky bottom-0 bg-white text-primary font-medium border-t border-rule"
                  >
                    Filter {directory} directory ({count})
                  </Command.Item>
                )}
                <Command.Empty className="border-t border-rule px-5 py-8 text-sm">
                  No matching teams or events.
                </Command.Empty>
              </Command.List>
            </Command>
          ))}
      </dialog>
    </>
  );
}
