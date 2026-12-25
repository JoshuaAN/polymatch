"use client";

import { useMemo, useState } from "react";
import {
  createColumnHelper,
  createPaginatedRowModel,
  createSortedRowModel,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_text,
  sortFn_alphanumeric,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { Button, Input } from "@/components/ui/controls";
import { Filter } from "./filter";
import { Preview } from "./preview";
import { teams, type Team } from "./sample";

const districts = {
  FIT: "FIRST in Texas",
  FIM: "FIRST in Michigan",
  ISR: "Israel",
  NE: "New England",
  ONT: "Ontario",
  PNW: "Pacific Northwest",
  "—": "No district",
};
const states = {
  CA: "California",
  CT: "Connecticut",
  IL: "Illinois",
  MA: "Massachusetts",
  MI: "Michigan",
  MO: "Missouri",
  NV: "Nevada",
  TX: "Texas",
  WA: "Washington",
  "—": "No state",
};

const features = tableFeatures({
  rowSortingFeature,
  rowPaginationFeature,
  sortFns: { text: sortFn_text, alphanumeric: sortFn_alphanumeric },
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
});
const helper = createColumnHelper<typeof features, Team>();
const columns = helper.columns([
  helper.accessor("rank", { header: "Global", sortDescFirst: false }),
  helper.accessor("team", { header: "Team", sortDescFirst: false }),
  helper.accessor("name", { header: "Name", sortFn: "text" }),
  helper.accessor("district", { header: "District", sortFn: "text" }),
  helper.accessor("state", { header: "State", sortFn: "text" }),
  helper.accessor("auto", { header: "Auto" }),
  helper.accessor("teleop", { header: "Teleop" }),
  helper.accessor("endgame", { header: "Endgame" }),
  helper.accessor("epa", { header: "EPA" }),
  helper.accessor("record", { header: "W–L–T", sortFn: "alphanumeric" }),
]);

const initialState = {
  pagination: { pageIndex: 0, pageSize: 10 },
  sorting: [{ id: "epa", desc: true }],
};
const emptyFilters = { query: "", district: "", state: "" };
export function TeamsDirectory() {
  const [filters, setFilters] = useState(emptyFilters);
  const { query, district, state } = filters;
  const data = useMemo(() => {
    const term = query.trim().toLowerCase().replace(/^#/, "");
    return teams.filter(
      (t) =>
        (!district || t.district === district) &&
        (!state || t.state === state) &&
        (String(t.team).includes(term) || t.name.toLowerCase().includes(term)),
    );
  }, [query, district, state]);
  const table = useTable({
    features,
    data,
    columns,
    initialState,
    enableSortingRemoval: false,
    enableMultiSort: false,
    autoResetPageIndex: false,
  });
  const { pageIndex, pageSize } = table.state.pagination;
  function change(next: typeof filters) {
    setFilters(next);
    table.setPageIndex(0);
  }
  const reset = () => change(emptyFilters);
  return (
    <section
      className="px-4 md:pl-7 md:pr-[30px] pt-8 pb-10"
      aria-label="Team rankings"
    >
      <div className="directory-filters">
        <Input
          type="search"
          aria-label="Search team number or name"
          placeholder="Search team number or name"
          value={query}
          onChange={(event) =>
            change({ ...filters, query: event.target.value })
          }
        />
        <Filter
          label="district"
          options={districts}
          value={district}
          onChange={(district) => change({ ...filters, district })}
        />
        <Filter
          label="state"
          options={states}
          value={state}
          onChange={(state) => change({ ...filters, state })}
        />
        <Button className="justify-self-end h-11 mr-0.5" onClick={reset}>
          Clear filters
        </Button>
      </div>
      <div
        className="overflow-x-auto mt-[39px]"
        role="region"
        aria-label="Ranked teams"
        tabIndex={0}
      >
        <table className="rankings">
          <caption className="sr-only">
            2025 global team rankings, sample data
          </caption>
          <colgroup>
            {[8, 5.4, 22.3, 8.9, 8.9, 8.1, 8.6, 9.9, 7.8, 12.1].map(
              (width, i) => (
                <col key={i} style={{ width: width + "%" }} />
              ),
            )}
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
              const t = row.original;
              return (
                <tr key={t.team}>
                  <td>#{t.rank}</td>
                  <td>
                    {t.team === 254 ? (
                      <Preview type="team" className="team-link">
                        {t.team}
                      </Preview>
                    ) : (
                      t.team
                    )}
                  </td>
                  <td>
                    {t.team === 254 ? (
                      <span className="text-primary underline underline-offset-2">
                        {t.name}
                      </span>
                    ) : (
                      t.name
                    )}
                  </td>
                  <td>{t.district}</td>
                  <td>{t.state}</td>
                  {[t.auto, t.teleop, t.endgame, t.epa].map((v, i) => (
                    <td key={i}>{v.toFixed(1)}</td>
                  ))}
                  <td>{t.record}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {data.length === 0 && (
        <div className="py-16 px-4">
          <h2 className="text-[23px] font-bold">No matching teams</h2>
          <p className="text-muted my-5">
            Check the team name or number, or reset the search and filters.
          </p>
          <Button className="underline" onClick={reset}>
            Reset search and filters
          </Button>
        </div>
      )}
      <nav aria-label="Team pages" className="pagination">
        <span
          role="status"
          className="font-mono text-[13px] font-medium text-muted mr-[17px]"
        >
          {data.length
            ? pageIndex * pageSize +
              1 +
              "–" +
              Math.min((pageIndex + 1) * pageSize, data.length) +
              " of " +
              data.length
            : "0 results"}
        </span>
        {table.getPageCount() > 1 && (
          <>
            <Button
              className="w-[90px] mr-0.5"
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
            >
              Previous
            </Button>
            {Array.from({ length: table.getPageCount() }, (_, i) => (
              <Button
                key={i}
                aria-label={"Page " + (i + 1)}
                aria-current={i === pageIndex ? "page" : undefined}
                className="w-[42px]"
                onClick={() => table.setPageIndex(i)}
              >
                {i + 1}
              </Button>
            ))}
            <Button
              className="w-[84px] ml-0.5"
              disabled={!table.getCanNextPage()}
              onClick={() => table.nextPage()}
            >
              Next
            </Button>
          </>
        )}
      </nav>
    </section>
  );
}
