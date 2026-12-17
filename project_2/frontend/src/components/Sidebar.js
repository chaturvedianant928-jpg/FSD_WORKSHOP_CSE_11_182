
import React from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  CalendarDays,
  Wallet,
  Settings,
  BriefcaseBusiness,
  X
} from "lucide-react";

const h = React.createElement;

const navigation = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Employees", path: "/employees", icon: Users },
  { name: "Departments", path: "/departments", icon: Building2 },
  { name: "Attendance", path: "/attendance", icon: CalendarCheck },
  { name: "Leave Management", path: "/leaves", icon: CalendarDays },
  { name: "Payroll", path: "/payroll", icon: Wallet }
];

function Sidebar() {
  return h(
    "aside",
    { className: "sidebar" },

    h("div", { className: "sidebar-brand" },
      h("div", { className: "brand-icon" },
        h(BriefcaseBusiness, { size: 23 })
      ),
      h("div", { className: "brand-text" },
        h("h2", null, "NEXHR"),
        h("span", null, "WORKFORCE MANAGEMENT")
      )
    ),

    h("div", { className: "sidebar-section-title" }, "MAIN MENU"),

    h("nav", { className: "sidebar-navigation" },
      ...navigation.map((item) =>
        h(NavLink, {
          key: item.path,
          to: item.path,
          end: item.path === "/",
          className: ({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
        },
          h(item.icon, { size: 19 }),
          h("span", null, item.name)
        )
      )
    ),

    h("div", { className: "sidebar-bottom" },
      h("div", { className: "sidebar-section-title" }, "PREFERENCES"),
      h("div", { className: "sidebar-link sidebar-settings" },
        h(Settings, { size: 19 }),
        h("span", null, "Settings")
      ),
      h("div", { className: "sidebar-footer" },
        h("span", null, "NEXHR HRMS"),
        h("small", null, "Workforce Management System")
      )
    )
  );
}

export default Sidebar;
