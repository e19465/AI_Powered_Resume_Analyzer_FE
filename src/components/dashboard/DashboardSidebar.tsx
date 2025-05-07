"use client";

import React from "react";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { ProgressLink } from "../nprogress/NProgressHandler";
import { LayoutDashboard, BarChart2 } from "lucide-react";
import DashboardToolsDropdown from "./DashboardToolsDropdown";
///////////////////////////////////////////////////////////////

interface DashboardSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  {
    name: "Dashboard",
    path: "/dashboard",
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
  {
    name: "Analyses",
    path: "/dashboard/analyses",
    icon: <BarChart2 className="w-5 h-5" />,
  },
];

///////////////////////////////////////////////////////////////
const DashboardSidebar: React.FC<DashboardSidebarProps> = ({
  isOpen,
  onClose,
}) => {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{ x: "-100%" }}
      animate={{ x: isOpen ? 0 : "-100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      className="fixed md:static z-50 w-64 bg-base-200 shadow-lg h-full"
    >
      <div className="h-full flex flex-col">
        <div className="p-4 border-b border-base-300">
          <h2 className="text-xl font-semibold">Menu</h2>
        </div>

        {/* <div className="p-4 border-b border-base-300 w-full"> */}
        <DashboardToolsDropdown />
        {/* </div> */}

        <nav className="flex-1 overflow-y-auto p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => {
              const isActive =
                pathname === item.path ||
                (pathname.startsWith(item.path + "/") &&
                  item.path !== "/dashboard");
              return (
                <motion.li
                  key={item.path}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ProgressLink
                    href={item.path}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
                      isActive
                        ? "bg-primary text-primary-content"
                        : "hover:bg-base-300"
                    }`}
                    onClick={onClose}
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </ProgressLink>
                </motion.li>
              );
            })}
          </ul>
        </nav>
      </div>
    </motion.aside>
  );
};

export default DashboardSidebar;
