
import React from "react";
import {
  Users,
  UserCheck,
  UserX,
  CalendarDays,
  Wallet,
  ArrowUpRight,
  Clock,
  Plus,
  FileText,
  UserPlus
} from "lucide-react";

const h = React.createElement;

const stats = [
  {
    title: "Total Employees",
    value: "—",
    note: "Employee records",
    icon: Users,
    color: "blue"
  },
  {
    title: "Present Today",
    value: "—",
    note: "Attendance records",
    icon: UserCheck,
    color: "green"
  },
  {
    title: "On Leave",
    value: "—",
    note: "Approved leaves",
    icon: UserX,
    color: "orange"
  },
  {
    title: "Pending Requests",
    value: "—",
    note: "Awaiting review",
    icon: CalendarDays,
    color: "purple"
  }
];

const actions = [
  {
    title: "Add Employee",
    description: "Create an employee record",
    icon: UserPlus,
    path: "/employees"
  },
  {
    title: "Manage Attendance",
    description: "View attendance records",
    icon: Clock,
    path: "/attendance"
  },
  {
    title: "Review Leaves",
    description: "Manage leave applications",
    icon: CalendarDays,
    path: "/leaves"
  },
  {
    title: "Manage Payroll",
    description: "View salary records",
    icon: Wallet,
    path: "/payroll"
  }
];

function Dashboard() {
  return h(
    "main",
    { className: "dashboard-page" },

    h("div", { className: "page-heading dashboard-heading" },
      h("div", null,
        h("p", { className: "page-eyebrow" }, "OVERVIEW"),
        h("h1", null, "Dashboard"),
        h("p", { className: "page-description" },
          "Welcome back. Here's your workforce overview.")
      ),
      h("div", { className: "dashboard-date" },
        h(CalendarDays, { size: 17 }),
        new Date().toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric"
        })
      )
    ),

    h("section", { className: "stats-grid" },
      ...stats.map((item) =>
        h("article", { className: "dashboard-panel stat-card", key: item.title },
          h("div", { className: "stat-card-top" },
            h("span", { className: "stat-title" }, item.title),
            h("div", { className: `stat-icon ${item.color}` },
              h(item.icon, { size: 21 })
            )
          ),
          h("h2", { className: "stat-value" }, item.value),
          h("p", { className: "stat-note" }, item.note)
        )
      )
    ),

    h("section", { className: "dashboard-content-grid" },

      h("div", { className: "dashboard-panel dashboard-main-panel" },
        h("div", { className: "panel-heading" },
          h("div", null,
            h("h2", null, "Attendance Overview"),
            h("p", null, "Employee attendance activity")
          ),
          h("span", { className: "panel-period" }, "Today")
        ),
        h("div", { className: "dashboard-empty-state" },
          h("div", { className: "empty-illustration" },
            h(UserCheck, { size: 30 })
          ),
          h("h3", null, "Attendance data will appear here"),
          h("p", null,
            "Connect the attendance module to view workforce activity.")
        )
      ),

      h("div", { className: "dashboard-panel dashboard-side-panel" },
        h("div", { className: "panel-heading" },
          h("div", null,
            h("h2", null, "Quick Actions"),
            h("p", null, "Common management tasks")
          )
        ),
        h("div", { className: "quick-actions-list" },
          ...actions.map((action) =>
            h("a", {
              href: action.path,
              className: "quick-action",
              key: action.title
            },
              h("div", { className: "quick-action-icon" },
                h(action.icon, { size: 19 })
              ),
              h("div", { className: "quick-action-text" },
                h("strong", null, action.title),
                h("span", null, action.description)
              ),
              h(ArrowUpRight, { size: 17 })
            )
          )
        )
      )
    ),

    h("section", { className: "dashboard-panel dashboard-bottom-panel" },
      h("div", { className: "panel-heading" },
        h("div", null,
          h("h2", null, "Recent Activity"),
          h("p", null, "Latest updates across your organization")
        ),
        h(FileText, { size: 20 })
      ),
      h("div", { className: "dashboard-empty-state compact" },
        h("p", null, "No recent activity available yet.")
      )
    )
  );
}

export default Dashboard;
