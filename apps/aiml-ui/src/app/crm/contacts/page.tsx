"use client";

import { User } from "lucide-react";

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
import type { ContactSortField } from "@/domains/crm/types";
import { useContacts } from "@/hooks/use-contacts";
import { FormattedDate } from "@/components/ui/formatted-date";

export default function ContactsPage() {
  const { contacts, isLoading, sort, toggleSort } = useContacts();

  return (
    <div className="flex flex-col h-full relative overflow-hidden">
      <Header title="Contacts" />
      <main className="flex-1 relative overflow-hidden">
        <ScrollArea className="rounded-lg h-full">
          <Table>
            <TableHeader className="bg-[#171717] sticky top-0 z-10">
              <TableRow className="border-gray-6 border-b-[0.1px] text-[0.8125rem]">
                <TableHead className="w-[50px]" />
                <TableHead>
                  <SortableHeader<ContactSortField>
                    label="Name"
                    field="name"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead>
                  <SortableHeader<ContactSortField>
                    label="Email"
                    field="email"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead>
                  <SortableHeader<ContactSortField>
                    label="Company"
                    field="company"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead className="text-aiml-el-3">Title</TableHead>
                <TableHead>
                  <SortableHeader<ContactSortField>
                    label="Lead Score"
                    field="leadScore"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead>
                  <SortableHeader<ContactSortField>
                    label="Status"
                    field="status"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead>
                  <SortableHeader<ContactSortField>
                    label="Created"
                    field="createdAt"
                    sort={sort}
                    onSort={toggleSort}
                  />
                </TableHead>
                <TableHead>
                  <SortableHeader<ContactSortField>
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
                      <Skeleton className="h-4 w-40" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-24" />
                    </TableCell>
                    <TableCell>
                      <Skeleton className="h-4 w-28" />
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
              ) : contacts.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={9}
                    className="h-24 text-center text-aiml-el-3"
                  >
                    No contacts found.
                  </TableCell>
                </TableRow>
              ) : (
                contacts.map((contact) => (
                  <TableRow
                    key={contact.id}
                    className="border-b-gray-6 border-b-[0.1px] text-[0.8125rem] cursor-pointer"
                  >
                    <TableCell>
                      <div className="h-8 w-full flex items-center justify-center">
                        <User className="h-4 w-4 text-aiml-el-5" />
                      </div>
                    </TableCell>
                    <TableCell className="font-medium text-aiml-el-5">
                      {contact.firstName} {contact.lastName}
                    </TableCell>
                    <TableCell className="text-aiml-el-4 text-sm">
                      {contact.email}
                    </TableCell>
                    <TableCell className="text-aiml-el-5 text-sm">
                      {contact.company}
                    </TableCell>
                    <TableCell className="text-aiml-el-4 text-sm truncate max-w-[200px]">
                      {contact.title}
                    </TableCell>
                    <TableCell>
                      <LeadScore score={contact.leadScore} />
                    </TableCell>
                    <TableCell>
                      <StatusBadge status={contact.status} type="contact" />
                    </TableCell>
                    <TableCell>
                      <FormattedDate date={contact.createdAt} />
                    </TableCell>
                    <TableCell>
                      <FormattedDate date={contact.updatedAt} />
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
