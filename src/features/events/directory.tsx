"use client";

import { useMemo, useState } from "react";
import {
  createColumnHelper,
  createPaginatedRowModel,
  createSortedRowModel,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_text,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import {
  AppliedSearch,
  useDirectorySearch,
  eventMatches,
} from "@/features/search/global-search";
import { Button } from "@/components/ui/controls";
import { Pagination } from "@/components/pagination";
import { DirectoryRow } from "@/components/directory-row";
import Link from "next/link";
import { Filter } from "@/components/directory-filter";
import { directoryEvents as events } from "./sample";

const fields = ["week", "country", "state", "district"] as const;
const emptyFilters = { week: "", country: "", state: "", district: "" };

function choices(field: (typeof fields)[number], country: string) {
  const values = events
    .filter((e) => field !== "state" || !country || e.country === country)
    .map((e) => e[field])
    .filter(Boolean);
  const sorted = [...new Set(values)].sort((a, b) =>
    a === "Championship" ? 1 : b === "Championship" ? -1 : a.localeCompare(b)
  );
  return Object.fromEntries(sorted.map((value) => [value, value]));
}

const features = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  sortFns: { text: sortFn_text },
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
});
const helper = createColumnHelper<typeof features, (typeof events)[number]>();
const columns = helper.columns([
  helper.accessor("name", { header: "Event", sortFn: "text" }),
  helper.accessor("location", { header: "Location", sortFn: "text" }),
  helper.accessor("start", { header: "Dates", sortDescFirst: false }),
  helper.accessor("status", { header: "Status", sortFn: "text" }),
]);
const initialState = {
  pagination: { pageIndex: 0, pageSize: 10 },
  sorting: [{ id: "name", desc: false }],
};
export function EventsDirectory() {
  const { query, apply } = useDirectorySearch();
  const [filters, setFilters] = useState(emptyFilters);
  const data = useMemo(() => {
    const term = query.trim().toLowerCase();
    return events.filter((e) =>
      fields.every((key) => !filters[key] || e[key] === filters[key]) &&
      eventMatches(e, term)
    );
  }, [query, filters]);
  const table = useTable({
    features,
    data,
    columns,
    initialState,
    enableSortingRemoval: false,
    enableMultiSort: false,
    autoResetPageIndex: true,
  });
  const { pageIndex, pageSize } = table.state.pagination;
  function change(next: typeof filters) {
    if (next.state && !(next.state in choices("state", next.country))) {
      next = { ...next, state: "" };
    }
    setFilters(next);
    table.setPageIndex(0);
  }
  function reset() {
    apply("");
    change(emptyFilters);
  }
  return (
    <section
      className="px-4 md:pl-7 md:pr-[30px] pt-8 pb-10"
      aria-label="Event directory"
    >
      <div className="directory-heading">
        <h1>Events</h1>
        <span role="status">
          {data.length} {data.length === 1 ? "event" : "events"}
        </span>
      </div>
      <AppliedSearch />
      <div className="directory-filters event-filters">
        {fields.map((key) => (
          <Filter
            key={key}
            label={key}
            value={filters[key]}
            options={choices(key, filters.country)}
            onChange={(value) => change({ ...filters, [key]: value })}
          />
        ))}
        {Object.values(filters).some(Boolean) && (
          <Button className="justify-self-start h-10 px-2 rounded-control"
            onClick={() => change(emptyFilters)}>
            Clear filters
          </Button>
        )}
      </div>
      <p className="scroll-note">Scroll for dates and status →</p>

      <div
        className="directory-scroll"
        role="region"
        aria-label="Events"
        tabIndex={0}
      >
        <table className="rankings events">
          <caption className="sr-only">2025 events, sample data</caption>
          <colgroup>
            {columns.map((_, i) => (
              <col key={i} />
            ))}
          </colgroup>
          <thead>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((h) => {
                  const direction = h.column.getIsSorted();
                  return (
                    <th
                      key={h.id}
                      scope="col"
                      aria-sort={
                        direction
                          ? direction === "desc"
                            ? "descending"
                            : "ascending"
                          : undefined
                      }
                    >
                      <button
                        onClick={() => {
                          table.setPageIndex(0);
                          h.column.toggleSorting();
                        }}
                        type="button"
                        className="hover:text-primary h-full"
                      >
                        <table.FlexRender header={h} />
                        {direction && (
                          <span aria-hidden>
                            {direction === "desc" ? " ↓" : " ↑"}
                          </span>
                        )}
                      </button>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => {
              const e = row.original;
              return (
                <DirectoryRow key={e.code}>
                  <td>
                    <Link href={`/events/${e.code}`} className="team-link">
                      {e.name}
                    </Link>{" "}
                  </td>
                  <td>{e.location}</td>
                  <td>{e.dates}</td>
                  <td
                    className={
                      e.status === "In progress" ? "text-[#007566]" : undefined
                    }
                  >
                    {e.status}
                  </td>
                </DirectoryRow>
              );
            })}
          </tbody>
        </table>
      </div>
      {data.length === 0 && (
        <div className="py-16 px-4">
          <h2 className="text-[23px] font-bold">No matching events</h2>
          <p className="text-muted my-5">
            Try another search or change your filters.
          </p>
          <Button className="underline" onClick={reset}>
            Clear search and filters
          </Button>
        </div>
      )}
      <Pagination
        label="Event pages"
        total={data.length}
        pageIndex={pageIndex}
        pageSize={pageSize}
        go={(i) => table.setPageIndex(i)}
      />
    </section>
  );
}
