import { motion } from "framer-motion";
import CustomTooltip from "./CustomTooltip";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { customerGrowthData } from "../../data/chartData";

const CustomerGrowthChart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="bg-white dark:bg-gray-800 rounded-xl shadow p-5"
    >
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Customer Growth</h3>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={customerGrowthData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="customers" stroke="#16a34a" fill="#86efac" />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default CustomerGrowthChart;