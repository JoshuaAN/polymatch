import { Button } from "@/components/ui/controls";
export function Pagination({
  label,
  total,
  pageIndex,
  pageSize,
  go,
}: {
  label: string;
  total: number;
  pageIndex: number;
  pageSize: number;
  go: (page: number) => void;
}) {
  const pageCount = Math.ceil(total / pageSize);
  return (
    <nav aria-label={label} className="pagination">
      <span
        role="status"
        style={{ marginRight: pageCount > 1 ? 17 : 0 }}
        className="font-mono text-[13px] font-medium text-muted "
      >
        {total
          ? pageIndex * pageSize +
            1 +
            "–" +
            Math.min((pageIndex + 1) * pageSize, total) +
            " of " +
            total
          : "0 results"}
      </span>
      {pageCount > 1 && (
        <>
          <Button
            className="w-[90px] mr-0.5"
            disabled={pageIndex === 0}
            onClick={() => go(pageIndex - 1)}
          >
            Previous
          </Button>
          {Array.from({ length: pageCount }, (_, i) => (
            <Button
              key={i}
              aria-label={"Page " + (i + 1)}
              aria-current={i === pageIndex ? "page" : undefined}
              className="w-[42px]"
              onClick={() => go(i)}
            >
              {i + 1}
            </Button>
          ))}
          <Button
            className="w-[84px] ml-0.5"
            disabled={pageIndex + 1 >= pageCount}
            onClick={() => go(pageIndex + 1)}
          >
            Next
          </Button>
        </>
      )}
    </nav>
  );
}
