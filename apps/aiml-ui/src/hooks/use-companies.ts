import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import type {
  Company,
  CompanySortField,
  SortConfig,
} from "@/domains/crm/types";

export const useCompanies = () => {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sort, setSort] = useState<SortConfig<CompanySortField>>({
    field: "updatedAt",
    direction: "desc",
  });

  const fetchCompanies = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        sortField: sort.field,
        sortDirection: sort.direction,
      });
      const res = await fetch(`/api/crm/companies?${params}`);
      if (!res.ok) {
        const error = await res.json();
        setCompanies([]);
        console.error("Error fetching companies", error);
        toast.error(error?.error || "Error fetching companies");
        return;
      }
      const data = await res.json();
      setCompanies(data);
    } catch (error) {
      setCompanies([]);
      console.error("Error fetching companies", error);
      toast.error("Error fetching companies");
    } finally {
      setIsLoading(false);
    }
  }, [sort.field, sort.direction]);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  const toggleSort = useCallback(
    (field: CompanySortField) => {
      setSort((prev) => ({
        field,
        direction:
          prev.field === field && prev.direction === "desc" ? "asc" : "desc",
      }));
    },
    [],
  );

  return { companies, isLoading, sort, setSort, toggleSort };
};
