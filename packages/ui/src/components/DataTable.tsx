"use client";

import { useMemo, useState } from "react";
import {
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import { Button, Spinner } from "./primitives";
import { Checkbox, SearchInput, Select } from "./forms";
import { Table, EditableCell, type DataColumn } from "./table";

export type TableQuery = {
  page: number;
  pageSize: number;
  search: string;
  filters: Record<string, string>;
  sorting: SortingState;
};
export type DataTableProps<T> = {
  label: string;
  data: readonly T[];
  columns: readonly DataColumn<T>[];
  getRowId: (row: T) => string;
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
  emptyMessage?: string;
  searchable?: boolean;
  normalize?: (value: string) => string;
  selectable?: boolean;
  selection?: readonly string[];
  onSelectionChange?: (ids: string[]) => void;
  pageSize?: number;
  paginate?: boolean;
  className?: string;
  server?: {
    query: TableQuery;
    total: number;
    onChange: (query: TableQuery) => void;
  };
};
const normalizeText = (value: string) => value.trim().toLowerCase();

export function DataTable<T>({
  label,
  data,
  columns,
  getRowId,
  loading,
  error,
  onRetry,
  emptyMessage = "موردی یافت نشد.",
  searchable,
  normalize = normalizeText,
  selectable,
  selection,
  onSelectionChange,
  pageSize = 10,
  paginate = true,
  server,
  className,
}: DataTableProps<T>) {
  const [local, setLocal] = useState<TableQuery>({
    page: 1,
    pageSize,
    search: "",
    filters: {},
    sorting: [],
  });
  const [selected, setSelected] = useState<string[]>([]);
  const query = server?.query ?? local;
  const limit = Math.max(1, Math.trunc(query.pageSize) || 10);
  const manual = !!server;
  function update(patch: Partial<TableQuery>) {
    const next = { ...query, page: 1, ...patch };
    if (server) server.onChange(next);
    else setLocal(next);
  }
  // Filtering reads scalar values, independently of display cells and custom comparators.
  const rows = useMemo(() => {
    const keys = new Set<string>();
    const words = normalize(query.search).split(/\s+/).filter(Boolean);
    return data.filter((row) => {
      const id = getRowId(row);
      if (!id || keys.has(id))
        throw new Error("DataTable requires unique, non-empty row IDs");
      keys.add(id);
      if (manual) return true;
      return (
        columns.every(
          (c) =>
            !query.filters[c.id] ||
            String(c.value(row)) === query.filters[c.id],
        ) &&
        words.every((word) =>
          columns.some((c) => normalize(String(c.value(row))).includes(word)),
        )
      );
    });
  }, [columns, data, getRowId, manual, normalize, query.search, query.filters]);
  const definitions = useMemo<ColumnDef<T>[]>(
    () =>
      columns.map((c) => ({
        id: c.id,
        accessorFn: c.value,
        enableSorting: c.sortable !== false,
        sortDescFirst: false,
        sortingFn: c.compare
          ? (a, b) => c.compare!(a.original, b.original)
          : "alphanumeric",
      })),
    [columns],
  );
  const table = useReactTable({
    data: rows,
    columns: definitions,
    getRowId,
    state: { sorting: query.sorting },
    onSortingChange: (next) =>
      update({
        sorting: typeof next === "function" ? next(query.sorting) : next,
      }),
    maxMultiSortColCount: 3,
    manualSorting: manual,
    autoResetPageIndex: false,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });
  const count = server?.total ?? rows.length;
  const pages = Math.max(1, Math.ceil(count / limit));
  const page = Math.max(1, Math.min(query.page, pages));
  const ordered = table.getRowModel().rows;
  const visible =
    manual || !paginate
      ? ordered
      : ordered.slice((page - 1) * limit, page * limit);
  const ids = new Set(selection ?? selected);
  const checked = visible.filter((row) => ids.has(row.id)).length;
  function toggle(keys: string[], enabled: boolean) {
    const next = new Set(ids);
    for (const id of keys) {
      if (enabled) next.add(id);
      else next.delete(id);
    }
    if (selection === undefined) setSelected([...next]);
    onSelectionChange?.([...next]);
  }
  const filters = columns.filter((c) => c.filterOptions?.length);
  const unavailable = loading || !!error || visible.length === 0;
  return (
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-4">
      {(searchable || filters.length > 0) && (
        <div className="flex flex-wrap items-center gap-2">
          {searchable && (
            <SearchInput
              aria-label="جست‌وجو"
              value={query.search}
              onValueChange={(search) => update({ search })}
            />
          )}
          {filters.map((c) => (
            <Select
              key={c.id}
              aria-label={`فیلتر ${c.header}`}
              className="w-auto max-w-full"
              value={query.filters[c.id] ?? ""}
              onChange={(e) => {
                const next = { ...query.filters };
                if (e.target.value) next[c.id] = e.target.value;
                else delete next[c.id];
                update({ filters: next });
              }}
            >
              <option value="">{c.header}: همه</option>
              {c.filterOptions?.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          ))}
        </div>
      )}
      <Table aria-label={label} aria-busy={loading} className={className}>
        <thead>
          <tr>
            {selectable && (
              <th scope="col">
                <Checkbox
                  aria-label="انتخاب صفحه"
                  disabled={unavailable}
                  checked={!unavailable && checked === visible.length}
                  indeterminate={
                    !unavailable && !!checked && checked < visible.length
                  }
                  onChange={(e) =>
                    toggle(
                      visible.map((r) => r.id),
                      e.target.checked,
                    )
                  }
                />
              </th>
            )}
            {columns.map((c) => {
              const column = table.getColumn(c.id)!;
              const sort = column.getIsSorted();
              const Icon =
                sort === "asc"
                  ? ArrowUp
                  : sort === "desc"
                    ? ArrowDown
                    : ArrowUpDown;
              return (
                <th
                  key={c.id}
                  scope="col"
                  aria-sort={
                    sort && column.getSortIndex() === 0
                      ? sort === "asc"
                        ? "ascending"
                        : "descending"
                      : undefined
                  }
                >
                  {column.getCanSort() ? (
                    <button
                      type="button"
                      className="inline-flex items-center gap-1 hover:text-brand"
                      aria-label={c.header}
                      onClick={column.getToggleSortingHandler()}
                    >
                      {c.header}
                      <Icon size={14} aria-hidden />
                      {sort && query.sorting.length > 1 && (
                        <sup>{column.getSortIndex() + 1}</sup>
                      )}
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {unavailable ? (
            <tr>
              <td colSpan={columns.length + Number(!!selectable)}>
                <div
                  className="flex justify-center items-center gap-2 py-6 text-secondary-text"
                  role={error ? "alert" : "status"}
                >
                  {error ? (
                    <>
                      {error}
                      {onRetry && (
                        <Button variant="outline" onClick={onRetry}>
                          تلاش دوباره
                        </Button>
                      )}
                    </>
                  ) : loading ? (
                    <>
                      <Spinner />
                      در حال بارگذاری…
                    </>
                  ) : (
                    emptyMessage
                  )}
                </div>
              </td>
            </tr>
          ) : (
            visible.map(({ id, original }) => (
              <tr
                key={id}
                aria-selected={selectable ? ids.has(id) : undefined}
                className="aria-selected:bg-selected"
              >
                {selectable && (
                  <td>
                    <Checkbox
                      aria-label={`انتخاب ${id}`}
                      checked={ids.has(id)}
                      onChange={(e) => toggle([id], e.target.checked)}
                    />
                  </td>
                )}
                {columns.map((c) => (
                  <td key={c.id}>
                    <EditableCell row={original} column={c} id={id}>
                      {c.render ? (
                        c.render(original)
                      ) : (
                        <bdi>{c.value(original)}</bdi>
                      )}
                    </EditableCell>
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </Table>
      {paginate && !loading && !error && count > 0 && (
        <nav
          className="flex flex-wrap items-center justify-center gap-2 text-xs"
          aria-label={`صفحه‌بندی ${label}`}
        >
          <Button
            variant="outline"
            size="sm"
            disabled={page === 1}
            onClick={() => update({ page: page - 1 })}
          >
            صفحه قبل
          </Button>
          <span aria-live="polite">
            {page} از {pages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= pages}
            onClick={() => update({ page: page + 1 })}
          >
            صفحه بعد
          </Button>
          <Select
            aria-label="تعداد در صفحه"
            className="w-auto"
            value={limit}
            onChange={(e) => update({ pageSize: Number(e.target.value) })}
          >
            {[...new Set([limit, 10, 20, 50, 100])]
              .sort((a, b) => a - b)
              .map((n) => (
                <option key={n}>{n}</option>
              ))}
          </Select>
        </nav>
      )}
    </div>
  );
}
