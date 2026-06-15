import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { salesComparisonData } from "../../data/chartData";
import CustomTooltip from "./CustomTooltip";

const SalesComparisonChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow p-5"
    >
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Sales Comparison</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={salesComparisonData}>
          <defs>
            <linearGradient id="onlineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#22c55e" stopOpacity={1} />
              <stop offset="100%" stopColor="#22c55e" stopOpacity={0.6} />
            </linearGradient>
            <linearGradient id="offlineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#94a3b8" stopOpacity={1} />
              <stop offset="100%" stopColor="#94a3b8" stopOpacity={0.6} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
          <XAxis dataKey="month" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip content={<CustomTooltip />} />
          <Legend />
          <Bar dataKey="online" fill="url(#onlineGradient)" radius={[6, 6, 0, 0]} />
          <Bar dataKey="offline" fill="url(#offlineGradient)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default SalesComparisonChart;