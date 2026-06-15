import { motion } from "framer-motion";
import { useFetch } from "../../hooks/useFetch";
import type { KPI } from "../../types";
import KpiCard from "./KpiCard";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

const KpiSection = () => {
  const { data, loading, error } = useFetch<KPI[]>("/kpis");

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="bg-white dark:bg-gray-800 rounded-xl shadow p-5 h-24 animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-100 text-red-700 p-4 rounded-xl">
        Error loading KPIs: {error}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="bg-gray-100 dark:bg-gray-800 text-gray-500 p-4 rounded-xl text-center">
        No KPI data available.
      </div>
    );
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4"
    >
      {data.map((kpi) => (
        <motion.div key={kpi.id} variants={item}>
          <KpiCard kpi={kpi} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default KpiSection;