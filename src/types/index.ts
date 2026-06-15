
export interface KPI {
  id: number;
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
}

export interface Customer {
  id: number;
  name: string;
  revenue: number;
  orders: number;
  status: "Active" | "Inactive" | "Pending";
  region: string;
}