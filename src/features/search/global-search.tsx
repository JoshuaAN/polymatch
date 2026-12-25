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
import { flushSync } from "react-dom";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { Search, X } from "lucide-react";
import type { Team } from "@/features/teams/sample";
import type { events } from "@/features/events/sample";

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
      className="mb-5 flex max-w-full items-center gap-3 bg-highlight text-primary py-2 px-3 text-sm"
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

  const trigger = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState<typeof import("./index-data")>();
  const [failed, setFailed] = useState(false);
  const loadIndex = useCallback(async () => {
    setFailed(false);
    try {
      setIndex(await import("./index-data"));
    } catch {
      setFailed(true);
    }
  }, []);
  const teams = index?.teams ?? [];
  const events = index?.events ?? [];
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
    if (!index) void loadIndex();
    // Keep focus in the original tap so mobile Safari can present the keyboard.
    flushSync(() => setOpen(true));
    dialog.current?.showModal();
    input.current?.focus();
    input.current?.select();
  }, [query, index, loadIndex]);
  function close() {
    dialog.current?.close();
    trigger.current?.focus({ preventScroll: true });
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
  return (
    <>
      <button
        type="button"
        aria-label="Search teams and events"
        ref={trigger}
        aria-keyshortcuts="Meta+k Control+k"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={show}
        className="search-trigger"
      >
        <Search size={17} aria-hidden />
        <span>Search</span>
      </button>
      <dialog
        ref={dialog}
        aria-label="Search teams and events"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onKeyDown={(e) => {
          if (e.key !== "Tab") return;
          const controls = Array.from(
            e.currentTarget.querySelectorAll<HTMLElement>("input,button"),
          );
          const edge = e.shiftKey ? controls[0] : controls[controls.length - 1];
          if (document.activeElement === edge) {
            e.preventDefault();
            controls[e.shiftKey ? controls.length - 1 : 0]?.focus();
          }
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="global-search text-ink bg-surface backdrop:bg-[#10233766]"
      >
        {open && (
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
            <div className="flex items-center px-4 gap-3 h-14 focus-within:shadow-[inset_0_-2px_0_#0057ba]">
              <Search size={19} aria-hidden className="text-muted shrink-0" />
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
                className="text-muted p-2 -mr-2 hover:bg-quiet rounded-control"
              >
                <X size={18} aria-hidden />
              </button>
            </div>
            <Command.List className="search-list">
              {teamResults.length > 0 && (
                <Command.Group heading={term ? "Teams" : "Teams · Highest EPA"}>
                  {teamResults.map((t) => (
                    <Command.Item
                      key={t.team}
                      value={"team-" + t.team}
                      onSelect={() => {
                        close();
                        router.push("/teams/" + t.team);
                      }}
                    >
                      <span className="result-id text-primary w-16 shrink-0">
                        {t.team}
                      </span>
                      {t.name}
                    </Command.Item>
                  ))}
                </Command.Group>
              )}
              {eventResults.length > 0 && (
                <Command.Group
                  heading={term ? "Events" : "Events · Suggestions"}
                >
                  {eventResults.map((e) => (
                    <Command.Item
                      key={e.code}
                      value={"event-" + e.code}
                      onSelect={() => {
                        close();
                        router.push("/events/" + e.code);
                      }}
                      className="justify-between gap-4"
                    >
                      <span className="font-semibold">{e.name}</span>
                      <span className="text-muted text-right text-[13px]">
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
                  className="sticky bottom-0 bg-surface text-primary font-medium border-t border-rule"
                >
                  Filter {directory} directory ({count})
                </Command.Item>
              )}
              {!index ? (
                failed ? (
                  <div role="alert" className="p-5 text-sm">
                    Search data couldn’t load.{" "}
                    <button
                      className="text-primary underline ml-2"
                      onClick={() => {
                        input.current?.focus();
                        void loadIndex();
                      }}
                    >
                      Try again
                    </button>
                  </div>
                ) : (
                  <p role="status" className="p-5 text-sm text-muted">
                    Loading teams and events…
                  </p>
                )
              ) : (
                <Command.Empty className="p-5 text-sm">
                  <strong>No matching teams or events</strong>
                  <p className="text-muted mt-1">
                    Try a team number, name, event code or location.
                  </p>
                </Command.Empty>
              )}
            </Command.List>
          </Command>
        )}
      </dialog>
    </>
  );
}
