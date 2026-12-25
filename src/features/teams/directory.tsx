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
import {
  AppliedSearch,
  useDirectorySearch,
  teamMatches,
} from "@/features/search/global-search";
import { Button } from "@/components/ui/controls";
import { metric } from "./format";
import { Filter } from "@/components/directory-filter";
import { Pagination } from "@/components/pagination";
import { DirectoryRow } from "@/components/directory-row";
import Link from "next/link";
import { teams, type Team } from "./sample";

const districts = {
  FIT: "FIRST in Texas",
  FIM: "FIRST in Michigan",
  ISR: "Israel",
  NE: "New England",
  ONT: "Ontario",
  PNW: "Pacific Northwest",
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
  helper.accessor("epa", { header: "EPA" }),
  helper.accessor("auto", { header: "Auto" }),
  helper.accessor("teleop", { header: "Teleop" }),
  helper.accessor("endgame", { header: "Endgame" }),
  helper.accessor("record", { header: "W–L–T", sortFn: "alphanumeric" }),
]);

const initialState = {
  pagination: { pageIndex: 0, pageSize: 10 },
  sorting: [{ id: "epa", desc: true }],
};
const emptyFilters = { district: "", state: "" };
export function TeamsDirectory() {
  const [filters, setFilters] = useState(emptyFilters);
  const { query, apply } = useDirectorySearch();
  const { district, state } = filters;
  const data = useMemo(() => {
    const term = query.trim().toLowerCase().replace(/^#/, "");
    return teams.filter(
      (t) =>
        (!district || t.district === district) &&
        (!state || t.state === state) &&
        teamMatches(t, term),
    );
  }, [query, district, state]);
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
    setFilters(next);
    table.setPageIndex(0);
  }
  const reset = () => {
    apply("");
    change(emptyFilters);
  };
  return (
    <section
      className="px-4 md:pl-7 md:pr-[30px] pt-8 pb-10"
      aria-label="Team rankings"
    >
      <div className="directory-heading">
        <h1>Team rankings</h1>
        <span role="status">
          {data.length} {data.length === 1 ? "team" : "teams"}
          {district || state || query ? " · Global ranks retained" : ""}
        </span>
      </div>
      <AppliedSearch />
      <div className="directory-filters">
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
        {(district || state || query) && (
          <Button
            className="justify-self-start h-10 px-2 rounded-control"
            onClick={reset}
          >
            Clear filters
          </Button>
        )}
      </div>
      <p className="scroll-note">Scroll for scoring details and record →</p>
      <div
        className="directory-scroll"
        role="region"
        aria-label="Ranked teams, scroll for scoring details and record"
        tabIndex={0}
      >
        <table className="rankings team-grid">
          <caption className="sr-only">
            2025 global team rankings, sample data
          </caption>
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
              const t = row.original;
              return (
                <DirectoryRow key={t.team}>
                  <td>#{t.rank}</td>
                  <td>
                    <Link
                      href={`/teams/${t.team}`}
                      className="team-link"
                      aria-label={`View Team ${t.team}, ${t.name}`}
                    >
                      {t.team}
                    </Link>
                  </td>
                  <td className="team-name">{t.name}</td>
                  {[t.epa, t.auto, t.teleop, t.endgame].map((v, i) => (
                    <td key={i}>{metric(v)}</td>
                  ))}
                  <td>{t.record}</td>
                </DirectoryRow>
              );
            })}
          </tbody>
        </table>
      </div>
      {data.length === 0 && (
        <div className="py-16 px-4">
          <h2 className="text-[23px] font-bold">No matching teams</h2>
          <p className="text-muted my-5">
            Check the team name, number, or selected filters.
          </p>
          <Button className="underline" onClick={reset}>
            Clear search and filters
          </Button>
        </div>
      )}
      <Pagination
        label="Team pages"
        total={data.length}
        pageIndex={pageIndex}
        pageSize={pageSize}
        go={(i) => table.setPageIndex(i)}
      />
    </section>
  );
}
