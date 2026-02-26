"use client";

import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";

import { cn } from "@/lib/utils";
import type { SortConfig, SortDirection } from "@/domains/crm/types";

interface SortableHeaderProps<T extends string> {
  label: string;
  field: T;
  sort: SortConfig<T>;
  onSort: (field: T) => void;
  className?: string;
}

export function SortableHeader<T extends string>({
  label,
  field,
  sort,
  onSort,
  className,
}: SortableHeaderProps<T>) {
  const isActive = sort.field === field;

  return (
    <button
      type="button"
      onClick={() => onSort(field)}
      className={cn(
        "flex items-center gap-1 text-left font-medium transition-colors hover:text-aiml-el-5",
        isActive ? "text-aiml-el-5" : "text-aiml-el-3",
        className,
      )}
    >
      {label}
      {isActive ? (
        sort.direction === "desc" ? (
          <ArrowDown className="h-3 w-3" />
        ) : (
          <ArrowUp className="h-3 w-3" />
        )
      ) : (
        <ArrowUpDown className="h-3 w-3 opacity-40" />
      )}
    </button>
  );
}
