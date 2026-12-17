
import React, { useState } from "react";
import {
  CalendarDays,
  Plus,
  Search,
  X,
  Check,
  Clock,
  XCircle
} from "lucide-react";

const h = React.createElement;

function Leaves() {
  const [leaves, setLeaves] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    type: "Casual Leave",
    from: "",
    to: "",
    reason: ""
  });

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const applyLeave = (event) => {
    event.preventDefault();

    if (form.to < form.from) {
      alert("End date cannot be before start date.");
      return;
    }

    setLeaves([
      ...leaves,
      {
        ...form,
        id: Date.now(),
        employee: "Current Employee",
        status: "Pending"
      }
    ]);

    setForm({
      type: "Casual Leave",
      from: "",
      to: "",
      reason: ""
    });

    setShowForm(false);
  };

  const updateStatus = (id, status) => {
    setLeaves(leaves.map((leave) =>
      leave.id === id ? { ...leave, status } : leave
    ));
  };

  const filteredLeaves = leaves.filter((leave) =>
    `${leave.employee} ${leave.type} ${leave.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const statusClass = (status) => {
    if (status === "Approved") return "active";
    if (status === "Rejected") return "rejected";
    return "pending";
  };

  return h(
    "main",
    { className: "leaves-page" },

    h("div", { className: "page-heading" },
      h("div", null,
        h("p", { className: "page-eyebrow" }, "TIME OFF"),
        h("h1", null, "Leave Management"),
        h("p", { className: "page-description" },
          "Manage employee leave applications and requests.")
      ),
      h("button", {
        className: "primary-button",
        onClick: () => setShowForm(true)
      }, h(Plus, { size: 18 }), " Apply for Leave")
    ),

    h("div", { className: "leave-summary" },
      ...[
        { label: "Total Requests", value: leaves.length, icon: CalendarDays },
        { label: "Pending", value: leaves.filter((item) => item.status === "Pending").length, icon: Clock },
        { label: "Approved", value: leaves.filter((item) => item.status === "Approved").length, icon: Check },
        { label: "Rejected", value: leaves.filter((item) => item.status === "Rejected").length, icon: XCircle }
      ].map((item) =>
        h("div", { className: "dashboard-panel leave-summary-card", key: item.label },
          h("div", { className: "attendance-icon" },
            h(item.icon, { size: 21 })
          ),
          h("div", null,
            h("p", null, item.label),
            h("h2", null, String(item.value))
          )
        )
      )
    ),

    h("section", { className: "dashboard-panel employee-panel" },
      h("div", { className: "employee-toolbar" },
        h("div", { className: "employee-count" },
          h(CalendarDays, { size: 20 }),
          h("span", null, "Leave Applications")
        ),
        h("div", { className: "search-box" },
          h(Search, { size: 18 }),
          h("input", {
            type: "search",
            placeholder: "Search leave requests...",
            value: search,
            onChange: (event) => setSearch(event.target.value)
          })
        )
      ),

      h("div", { className: "table-wrapper" },
        h("table", { className: "employee-table" },
          h("thead", null,
            h("tr", null,
              ...["Employee", "Leave Type", "From", "To", "Reason", "Status", "Actions"]
                .map((heading) => h("th", { key: heading }, heading))
            )
          ),
          h("tbody", null,
            ...filteredLeaves.map((leave) =>
              h("tr", { key: leave.id },
                h("td", null, h("strong", null, leave.employee)),
                h("td", null, leave.type),
                h("td", null, leave.from),
                h("td", null, leave.to),
                h("td", null, leave.reason),
                h("td", null,
                  h("span", {
                    className: `status-badge ${statusClass(leave.status)}`
                  }, leave.status)
                ),
                h("td", null,
                  leave.status === "Pending"
                    ? h(React.Fragment, null,
                        h("button", {
                          className: "icon-button",
                          title: "Approve",
                          onClick: () => updateStatus(leave.id, "Approved")
                        }, h(Check, { size: 17 })),
                        h("button", {
                          className: "icon-button danger",
                          title: "Reject",
                          onClick: () => updateStatus(leave.id, "Rejected")
                        }, h(X, { size: 17 }))
                      )
                    : h("span", null, "—")
                )
              )
            )
          )
        ),

        filteredLeaves.length === 0
          ? h("div", { className: "empty-state" },
              h(CalendarDays, { size: 35 }),
              h("h3", null, "No leave applications"),
              h("p", null, "Leave requests will appear here.")
            )
          : null
      )
    ),

    showForm
      ? h("div", { className: "modal-overlay" },
          h("form", {
            className: "employee-form-modal",
            onSubmit: applyLeave
          },
            h("div", { className: "modal-heading" },
              h("h2", null, "Apply for Leave"),
              h("button", {
                type: "button",
                className: "icon-button",
                onClick: () => setShowForm(false)
              }, h(X, { size: 20 }))
            ),

            h("label", { className: "form-field" },
              "Leave Type",
              h("select", {
                name: "type",
                value: form.type,
                onChange: handleChange
              },
                ...["Casual Leave", "Sick Leave", "Earned Leave"].map((type) =>
                  h("option", { key: type, value: type }, type)
                )
              )
            ),

            ...[
              ["from", "Start Date"],
              ["to", "End Date"]
            ].map(([name, label]) =>
              h("label", { className: "form-field", key: name },
                label,
                h("input", {
                  type: "date",
                  name,
                  value: form[name],
                  onChange: handleChange,
                  required: true
                })
              )
            ),

            h("label", { className: "form-field" },
              "Reason",
              h("textarea", {
                name: "reason",
                value: form.reason,
                onChange: handleChange,
                placeholder: "Enter reason for leave",
                required: true,
                rows: 3
              })
            ),

            h("button", {
              type: "submit",
              className: "primary-button"
            }, "Submit Application")
          )
        )
      : null
  );
}

export default Leaves;
