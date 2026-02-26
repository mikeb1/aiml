import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { mockCompanies } from "@/domains/crm/mock-data";
import type { Company, CompanySortField, SortDirection } from "@/domains/crm/types";

function sortCompanies(
  companies: Company[],
  field: CompanySortField,
  direction: SortDirection,
): Company[] {
  const sorted = [...companies].sort((a, b) => {
    let comparison = 0;

    switch (field) {
      case "name":
        comparison = a.name.toLowerCase().localeCompare(b.name.toLowerCase());
        break;
      case "industry":
        comparison = a.industry.toLowerCase().localeCompare(b.industry.toLowerCase());
        break;
      case "size": {
        const sizeOrder: Record<string, number> = {
          "10-50": 1,
          "50-100": 2,
          "100-500": 3,
          "500-1000": 4,
          "1000-5000": 5,
          "5000+": 6,
        };
        comparison = (sizeOrder[a.size] || 0) - (sizeOrder[b.size] || 0);
        break;
      }
      case "leadScore":
        comparison = a.leadScore - b.leadScore;
        break;
      case "status":
        comparison = a.status.localeCompare(b.status);
        break;
      case "contactCount":
        comparison = a.contactCount - b.contactCount;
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
  const sortField = (searchParams.get("sortField") || "updatedAt") as CompanySortField;
  const sortDirection = (searchParams.get("sortDirection") || "desc") as SortDirection;

  const sorted = sortCompanies(mockCompanies, sortField, sortDirection);

  return NextResponse.json(sorted);
}
