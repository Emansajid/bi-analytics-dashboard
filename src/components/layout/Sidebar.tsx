import { useState } from "react";
import { useUIStore } from "../../store/uiStore";
import {
  LayoutDashboard,
  BarChart3,
  Users,
  ShoppingCart,
  FileText,
  Settings,
  LogOut,
} from "lucide-react";

const Sidebar = () => {
  const { sidebarOpen, toggleSidebar } = useUIStore();
  const [active, setActive] = useState("Dashboard");

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Analytics", icon: BarChart3 },
    { name: "Customers", icon: Users },
    { name: "Orders", icon: ShoppingCart },
    { name: "Reports", icon: FileText },
  ];

  return (
    <>
      {sidebarOpen && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
        />
      )}

      <aside
        className={`w-64 h-screen bg-gray-900 dark:bg-black text-white p-5 fixed left-0 top-0 z-40 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex items-center gap-2 mb-10 px-2 overflow-hidden">
  <div className="bg-green-500 p-2 rounded-lg flex-shrink-0">
    <LayoutDashboard size={22} className="text-white" />
  </div>
  <div className="overflow-hidden">
    <h1 className="text-base font-bold text-white leading-tight whitespace-nowrap truncate">
      BI Dashboard
    </h1>
    <p className="text-xs text-gray-400 whitespace-nowrap">Analytics Suite</p>
  </div>
</div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2">
            Menu
          </p>
          <nav className="flex flex-col gap-1">
            {menuItems.map((menuItem) => {
              const Icon = menuItem.icon;
              return (
                <a
                  key={menuItem.name}
                  href="#"
                  onClick={() => setActive(menuItem.name)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                    active === menuItem.name
                      ? "bg-green-500 text-white shadow-md"
                      : "text-gray-300 hover:bg-gray-800 hover:text-white"
                  }`}
                >
                  <Icon size={18} />
                  {menuItem.name}
                </a>
              );
            })}
          </nav>

          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 mb-2 mt-6">
            General
          </p>
          <nav className="flex flex-col gap-1">
            <a
              href="#"
              onClick={() => setActive("Settings")}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                active === "Settings"
                  ? "bg-green-500 text-white shadow-md"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <Settings size={18} />
              Settings
            </a>
          </nav>
        </div>

        <div className="border-t border-gray-800 pt-4 flex items-center gap-3 px-2">
          <div className="w-9 h-9 bg-green-500 rounded-full flex items-center justify-center font-bold text-sm">
            E
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Eman</p>
            <p className="text-xs text-gray-400">Frontend Intern</p>
          </div>
          <button className="text-gray-400 hover:text-red-400 transition">
            <LogOut size={18} />
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;