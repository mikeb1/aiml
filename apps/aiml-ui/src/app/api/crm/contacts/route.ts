import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { mockContacts } from "@/domains/crm/mock-data";
import type { Contact, ContactSortField, SortDirection } from "@/domains/crm/types";

function sortContacts(
  contacts: Contact[],
  field: ContactSortField,
  direction: SortDirection,
): Contact[] {
  const sorted = [...contacts].sort((a, b) => {
    let comparison = 0;

    switch (field) {
      case "name": {
        const nameA = `${a.lastName} ${a.firstName}`.toLowerCase();
        const nameB = `${b.lastName} ${b.firstName}`.toLowerCase();
        comparison = nameA.localeCompare(nameB);
        break;
      }
      case "email":
        comparison = a.email.toLowerCase().localeCompare(b.email.toLowerCase());
        break;
      case "company":
        comparison = a.company.toLowerCase().localeCompare(b.company.toLowerCase());
        break;
      case "leadScore":
        comparison = a.leadScore - b.leadScore;
        break;
      case "status":
        comparison = a.status.localeCompare(b.status);
        break;
      case "createdAt":
        comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
      case "updatedAt":
        comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
        break;
      default:
        comparison = new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
    }

    return direction === "desc" ? -comparison : comparison;
  });

  return sorted;
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const sortField = (searchParams.get("sortField") || "updatedAt") as ContactSortField;
  const sortDirection = (searchParams.get("sortDirection") || "desc") as SortDirection;

  const sorted = sortContacts(mockContacts, sortField, sortDirection);

  return NextResponse.json(sorted);
}
