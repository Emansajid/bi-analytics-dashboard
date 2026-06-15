import type { KPI } from "../../types";
import {
  DollarSign,
  Users,
  ShoppingBag,
  TrendingUp,
  Percent,
  ArrowUp,
  ArrowDown,
  type LucideIcon,
} from "lucide-react";

interface Props {
  kpi: KPI;
}

const iconMap: Record<string, LucideIcon> = {
  "Total Revenue": DollarSign,
  "Total Customers": Users,
  "Total Orders": ShoppingBag,
  "Monthly Growth": TrendingUp,
  "Conversion Rate": Percent,
};

const colorMap: Record<string, string> = {
  "Total Revenue": "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400",
  "Total Customers": "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
  "Total Orders": "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
  "Monthly Growth": "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
  "Conversion Rate": "bg-pink-100 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
};

const KpiCard = ({ kpi }: Props) => {
  const Icon = iconMap[kpi.title] || DollarSign;
  const colorClass = colorMap[kpi.title] || "bg-gray-100 text-gray-600";

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-5 flex flex-col gap-3 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between">
        <span className="text-gray-500 dark:text-gray-400 text-sm">{kpi.title}</span>
        <div className={`p-2 rounded-lg ${colorClass}`}>
          <Icon size={20} />
        </div>
      </div>
      <span className="text-2xl font-bold text-gray-800 dark:text-white">{kpi.value}</span>
      <span
        className={`text-sm font-medium flex items-center gap-1 ${
          kpi.isPositive ? "text-green-500" : "text-red-500"
        }`}
      >
        {kpi.isPositive ? <ArrowUp size={14} /> : <ArrowDown size={14} />}
        {kpi.change} vs last month
      </span>
    </div>
  );
};

export default KpiCard;