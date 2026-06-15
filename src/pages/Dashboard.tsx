import Sidebar from "../components/layout/Sidebar";
import Header from "../components/layout/Header";
import KpiSection from "../components/kpi/KpiSection";
import RevenueTrendChart from "../components/charts/RevenueTrendChart";
import SalesComparisonChart from "../components/charts/SalesComparisonChart";
import CustomerGrowthChart from "../components/charts/CustomerGrowthChart";
import CategoryDistributionChart from "../components/charts/CategoryDistributionChart";
import CustomerTable from "../components/table/CustomerTable";
const Dashboard = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <Header />
        <main className="lg:ml-64 p-4 sm:p-6 bg-gray-100 dark:bg-gray-900 min-h-screen space-y-6 transition-colors">
          <KpiSection />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <RevenueTrendChart />
            <SalesComparisonChart />
            <CustomerGrowthChart />
            <CategoryDistributionChart />
          </div>
          <CustomerTable />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;