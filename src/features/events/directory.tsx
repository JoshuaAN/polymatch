"use client";

import { useMemo } from "react";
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
import { Preview } from "@/components/preview";
import { events } from "./sample";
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
  const data = useMemo(() => {
    const term = query.trim().toLowerCase();
    return events.filter((e) => eventMatches(e, term));
  }, [query]);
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
  return (
    <section
      className="px-4 md:pl-7 md:pr-[30px] pt-8 pb-10"
      aria-label="Event directory"
    >
      <AppliedSearch />

      <div
        className="overflow-x-auto"
        role="region"
        aria-label="Events"
        tabIndex={0}
      >
        <table className="rankings events">
          <caption className="sr-only">2025 events, sample data</caption>
          <colgroup>
            {[38, 26, 18, 18].map((width, i) => (
              <col key={i} style={{ width: width + "%" }} />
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
                        className="uppercase tracking-[.03em] hover:text-primary h-full"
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
                <tr key={e.code}>
                  <td>
                    <Preview
                      label={`View ${e.name}`}
                      title={e.name}
                      details={[
                        ["Location", e.location],
                        ["Dates", e.dates],
                        ["Status", e.status],
                      ]}
                      className="team-link"
                    >
                      {e.name}
                    </Preview>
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
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {data.length === 0 && (
        <div className="py-16 px-4">
          <h2 className="text-[23px] font-bold">No matching events</h2>
          <p className="text-muted my-5">
            Check the event name, code or location, or clear the search to see
            all events.
          </p>
          <Button className="underline" onClick={() => apply("")}>
            Clear search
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
