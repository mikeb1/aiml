import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import type {
  Contact,
  ContactSortField,
  SortConfig,
} from "@/domains/crm/types";

export const useContacts = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [sort, setSort] = useState<SortConfig<ContactSortField>>({
    field: "updatedAt",
    direction: "desc",
  });

  const fetchContacts = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        sortField: sort.field,
        sortDirection: sort.direction,
      });
      const res = await fetch(`/api/crm/contacts?${params}`);
      if (!res.ok) {
        const error = await res.json();
        setContacts([]);
        console.error("Error fetching contacts", error);
        toast.error(error?.error || "Error fetching contacts");
        return;
      }
      const data = await res.json();
      setContacts(data);
    } catch (error) {
      setContacts([]);
      console.error("Error fetching contacts", error);
      toast.error("Error fetching contacts");
    } finally {
      setIsLoading(false);
    }
  }, [sort.field, sort.direction]);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const toggleSort = useCallback(
    (field: ContactSortField) => {
      setSort((prev) => ({
        field,
        direction:
          prev.field === field && prev.direction === "desc" ? "asc" : "desc",
      }));
    },
    [],
  );

  return { contacts, isLoading, sort, setSort, toggleSort };
};
