import type { Customer } from "../types";

export const exportToCSV = (data: Customer[], filename: string = "customers.csv") => {
  if (data.length === 0) return;

  const headers = ["Name", "Revenue", "Orders", "Status", "Region"];

  const rows = data.map((c) => [
    c.name,
    c.revenue,
    c.orders,
    c.status,
    c.region,
  ]);

  const csvContent =
    [headers, ...rows]
      .map((row) => row.map((value) => `"${value}"`).join(","))
      .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};