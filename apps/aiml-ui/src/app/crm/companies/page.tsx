"use client";

import { Building2 } from "lucide-react";

import { Header } from "@/components/ui/header";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { LeadScore } from "@/domains/crm/components/lead-score";
import { SortableHeader } from "@/domains/crm/components/sortable-header";
import { StatusBadge } from "@/domains/crm/components/status-badge";
import type { CompanySortField } from "@/domains/crm/types";
import { useCompanies } from "@/hooks/use-companies";
import { FormattedDate } from "@/components/ui/formatted-date";

export default function CompaniesPage() {
  const { companies, isLoading, sort, toggleSort } = useCompanies();

  return (
    <div className="flex flex-col h-full relative overflow-hidden">
      <Header title="Companies" />
      <main className="flex-1 relative overflow-hidden">
        <ScrollArea className="rounded-lg h-full">
          <Table>
            <TableHeader className="bg-[#171717] sticky top-0 z-10">
              <TableRow className="border-gray-6 border-b-[0.1px] text-[0.8125rem]">
                <TableHead className="w-[50px]" />
                <TableHead>
                  <SortableHeader<CompanySortField>
                    label="Name"
                    field="name"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead>
                  <SortableHeader<CompanySortField>
                    label="Industry"
                    field="industry"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead>
                  <SortableHeader<CompanySortField>
                    label="Size"
                    field="size"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead className="text-aiml-el-3">Revenue</TableHead>
                <TableHead>
                  <SortableHeader<CompanySortField>
                    label="Lead Score"
                    field="leadScore"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead>
                  <SortableHeader<CompanySortField>
                    label="Contacts"
                    field="contactCount"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead>
                  <SortableHeader<CompanySortField>
                    label="Status"
                    field="status"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead>
                  <SortableHeader<CompanySortField>
                    label="Created"
                    field="createdAt"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead>
                  <SortableHeader<CompanySortField>
                    label="Updated"
                    field="updatedAt"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody className="border-b border-gray-6">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow
                    key={`skeleton-${i}`}
                    className="border-b-gray-6 border-b-[0.1px] text-[0.8125rem]"
                  >
                    <TableCell>
                      <Skeleton className="h-8 w-8" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-32" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-28" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-20" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-12" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-12" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-16" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-20" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-20" />
                    </TableCell>
                  </TableRow>
                ))
              ) : companies.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={10}
                    className="h-24 text-center text-aiml-el-3"
                  >
                    No companies found.
                  </TableCell>
                </TableRow>
              ) : (
                companies.map((company) => (
                  <TableRow
                    key={company.id}
                    className="border-b-gray-6 border-b-[0.1px] text-[0.8125rem] cursor-pointer"
                  >
                    <TableCell>
                      <div className="h-8 w-full flex items-center justify-center">
                        <Building2 className="h-4 w-4 text-aiml-el-5" />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-aiml-el-5">
                      {company.name}
                    </TableCell>
                    <TableCell className="text-aiml-el-4 text-sm">
                      {company.industry}
                    </TableCell>
                    <TableCell className="text-aiml-el-4 text-sm">
                      {company.size}
                    </TableCell>
                    <TableCell className="text-aiml-el-4 text-sm">
                      {company.revenue}
                    </TableCell>
                    <TableCell>
                      <LeadScore score={company.leadScore} />
                    </TableCell>
                    <TableCell className="text-aiml-el-5 text-sm text-center">
                      {company.contactCount}
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={company.status} type="company" />
                    </TableCell>
                    <TableCell>
                      <FormattedDate date={company.createdAt} />
                    </TableCell>
                    <TableCell>
                      <FormattedDate date={company.updatedAt} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </ScrollArea>
      </main>
    </div>
  );
}
