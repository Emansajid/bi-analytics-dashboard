import { useState } from "react";
import { customerData } from "../../data/customerData";
import type { Customer } from "../../types";
import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { exportToCSV } from "../../utils/exportToCsv";
type SortKey = keyof Customer;

const ITEMS_PER_PAGE = 5;

const CustomerTable = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortAsc, setSortAsc] = useState(true);
  const [page, setPage] = useState(1);

  // Filter
  let filtered = customerData.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  if (statusFilter !== "All") {
    filtered = filtered.filter((c) => c.status === statusFilter);
  }

  // Sort
  filtered = [...filtered].sort((a, b) => {
    const valA = a[sortKey];
    const valB = b[sortKey];
    if (typeof valA === "number" && typeof valB === "number") {
      return sortAsc ? valA - valB : valB - valA;
    }
    return sortAsc
      ? String(valA).localeCompare(String(valB))
      : String(valB).localeCompare(String(valA));
  });

  // Pagination
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginated = filtered.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  const statusColor = (status: string) => {
    if (status === "Active") return "bg-green-100 text-green-700";
    if (status === "Pending") return "bg-yellow-100 text-yellow-700";
    return "bg-red-100 text-red-700";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow p-5 transition-colors"
    >
      <div className="flex flex-col sm:flex-row justify-between gap-3 mb-4">
  <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Customer Reports</h3>
  <div className="flex gap-2 flex-wrap">
    <button
      onClick={() => exportToCSV(filtered, "customer_report.csv")}
      className="flex items-center gap-2 px-3 py-1 border rounded-lg text-sm text-gray-700 dark:text-white dark:border-gray-600 hover:bg-green-50 dark:hover:bg-gray-700 transition"
    >
      <Download size={16} />
      Export CSV
    </button>
          <input
            type="text"
            placeholder="Search by name..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="border-b text-gray-500">
              {(["name", "revenue", "orders", "status", "region"] as SortKey[]).map(
                (key) => (
                  <th
                    key={key}
                    onClick={() => handleSort(key)}
                    className="py-2 px-3 cursor-pointer hover:text-green-600 capitalize"
                  >
                    {key} {sortKey === key ? (sortAsc ? "▲" : "▼") : ""}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {paginated.map((c) => (
              <tr key={c.id} className="border-b hover:bg-gray-50">
                <td className="py-2 px-3">{c.name}</td>
                <td className="py-2 px-3">${c.revenue.toLocaleString()}</td>
                <td className="py-2 px-3">{c.orders}</td>
                <td className="py-2 px-3">
                  <span className={`px-2 py-1 rounded-full text-xs ${statusColor(c.status)}`}>
                    {c.status}
                  </span>
                </td>
                <td className="py-2 px-3">{c.region}</td>
              </tr>
            ))}
            {paginated.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-4 text-gray-400">
                  No results found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-4 text-sm">
        <span className="text-gray-500">
          Page {page} of {totalPages || 1}
        </span>
        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="px-3 py-1 border rounded-lg disabled:opacity-50"
          >
            Prev
          </button>
          <button
            disabled={page === totalPages || totalPages === 0}
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 border rounded-lg disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default CustomerTable;