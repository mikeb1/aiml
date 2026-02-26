export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  title: string;
  leadScore: number;
  status: "active" | "inactive" | "lead" | "customer";
  createdAt: string;
  updatedAt: string;
}

export interface Company {
  id: string;
  name: string;
  industry: string;
  website: string;
  size: string;
  revenue: string;
  leadScore: number;
  status: "prospect" | "active" | "churned" | "partner";
  contactCount: number;
  createdAt: string;
  updatedAt: string;
}

export type SortDirection = "asc" | "desc";

export interface SortConfig<T extends string = string> {
  field: T;
  direction: SortDirection;
}

export type ContactSortField =
  | "name"
  | "email"
  | "company"
  | "leadScore"
  | "status"
  | "createdAt"
  | "updatedAt";

export type CompanySortField =
  | "name"
  | "industry"
  | "size"
  | "leadScore"
  | "status"
  | "contactCount"
  | "createdAt"
  | "updatedAt";
