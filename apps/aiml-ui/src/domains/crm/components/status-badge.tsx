import { cn } from "@/lib/utils";

const contactStatusStyles: Record<string, string> = {
  active: "bg-blue-400/10 text-blue-400",
  inactive: "bg-gray-400/10 text-gray-400",
  lead: "bg-purple-400/10 text-purple-400",
  customer: "bg-green-400/10 text-green-400",
};

const companyStatusStyles: Record<string, string> = {
  prospect: "bg-purple-400/10 text-purple-400",
  active: "bg-green-400/10 text-green-400",
  churned: "bg-red-400/10 text-red-400",
  partner: "bg-blue-400/10 text-blue-400",
};

export function StatusBadge({
  status,
  type,
}: {
  status: string;
  type: "contact" | "company";
}) {
  const styles =
    type === "contact" ? contactStatusStyles : companyStatusStyles;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium capitalize",
        styles[status] || "bg-gray-400/10 text-gray-400",
      )}
    >
      {status}
    </span>
  );
}
