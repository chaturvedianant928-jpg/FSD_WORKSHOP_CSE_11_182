
import React, { useState } from "react";
import {
  Wallet,
  Plus,
  Search,
  X,
  IndianRupee,
  FileText
} from "lucide-react";

const h = React.createElement;

function Payroll() {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    employee: "",
    month: "",
    basicSalary: "",
    allowances: "",
    deductions: ""
  });

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const savePayroll = (event) => {
    event.preventDefault();

    const basic = Number(form.basicSalary);
    const allowances = Number(form.allowances || 0);
    const deductions = Number(form.deductions || 0);

    if (basic <= 0 || allowances < 0 || deductions < 0) {
      alert("Enter valid salary amounts.");
      return;
    }

    if (deductions > basic + allowances) {
      alert("Deductions cannot exceed gross salary.");
      return;
    }

    setRecords([
      ...records,
      {
        ...form,
        id: Date.now(),
        netSalary: basic + allowances - deductions
      }
    ]);

    setForm({
      employee: "",
      month: "",
      basicSalary: "",
      allowances: "",
      deductions: ""
    });

    setShowForm(false);
  };

  const filteredRecords = records.filter((record) =>
    `${record.employee} ${record.month}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);

  return h(
    "main",
    { className: "payroll-page" },

    h("div", { className: "page-heading" },
      h("div", null,
        h("p", { className: "page-eyebrow" }, "COMPENSATION"),
        h("h1", null, "Payroll Management"),
        h("p", { className: "page-description" },
          "Manage salary records, allowances and deductions.")
      ),
      h("button", {
        className: "primary-button",
        onClick: () => setShowForm(true)
      }, h(Plus, { size: 18 }), " Add Payroll")
    ),

    h("div", { className: "leave-summary" },
      h("div", { className: "dashboard-panel leave-summary-card" },
        h("div", { className: "attendance-icon" },
          h(Wallet, { size: 21 })
        ),
        h("div", null,
          h("p", null, "Payroll Records"),
          h("h2", null, String(records.length))
        )
      ),
      h("div", { className: "dashboard-panel leave-summary-card" },
        h("div", { className: "attendance-icon" },
          h(IndianRupee, { size: 21 })
        ),
        h("div", null,
          h("p", null, "Total Net Payroll"),
          h("h2", null,
            formatCurrency(records.reduce(
              (total, record) => total + record.netSalary, 0
            ))
          )
        )
      )
    ),

    h("section", { className: "dashboard-panel employee-panel" },
      h("div", { className: "employee-toolbar" },
        h("div", { className: "employee-count" },
          h(FileText, { size: 20 }),
          h("span", null, "Salary Records")
        ),
        h("div", { className: "search-box" },
          h(Search, { size: 18 }),
          h("input", {
            type: "search",
            placeholder: "Search employee or month...",
            value: search,
            onChange: (event) => setSearch(event.target.value)
          })
        )
      ),

      h("div", { className: "table-wrapper" },
        h("table", { className: "employee-table" },
          h("thead", null,
            h("tr", null,
              ...["Employee", "Month", "Basic Salary", "Allowances", "Deductions", "Net Salary"]
                .map((heading) => h("th", { key: heading }, heading))
            )
          ),
          h("tbody", null,
            ...filteredRecords.map((record) =>
              h("tr", { key: record.id },
                h("td", null, h("strong", null, record.employee)),
                h("td", null, record.month),
                h("td", null, formatCurrency(Number(record.basicSalary))),
                h("td", null, formatCurrency(Number(record.allowances || 0))),
                h("td", null, formatCurrency(Number(record.deductions || 0))),
                h("td", null,
                  h("strong", null, formatCurrency(record.netSalary))
                )
              )
            )
          )
        ),

        filteredRecords.length === 0
          ? h("div", { className: "empty-state" },
              h(Wallet, { size: 35 }),
              h("h3", null, "No payroll records"),
              h("p", null, "Add a salary record to get started.")
            )
          : null
      )
    ),

    showForm
      ? h("div", { className: "modal-overlay" },
          h("form", {
            className: "employee-form-modal",
            onSubmit: savePayroll
          },
            h("div", { className: "modal-heading" },
              h("h2", null, "Add Payroll Record"),
              h("button", {
                type: "button",
                className: "icon-button",
                onClick: () => setShowForm(false)
              }, h(X, { size: 20 }))
            ),

            ...[
              ["employee", "Employee Name", "Enter employee name", "text"],
              ["month", "Payroll Month", "", "month"],
              ["basicSalary", "Basic Salary (₹)", "Enter basic salary", "number"],
              ["allowances", "Allowances (₹)", "Enter allowances", "number"],
              ["deductions", "Deductions (₹)", "Enter deductions", "number"]
            ].map(([name, label, placeholder, type]) =>
              h("label", { className: "form-field", key: name },
                label,
                h("input", {
                  name,
                  type,
                  value: form[name],
                  placeholder,
                  onChange: handleChange,
                  required: name === "employee" || name === "month" || name === "basicSalary",
                  min: type === "number" ? "0" : undefined
                })
              )
            ),

            h("button", {
              type: "submit",
              className: "primary-button"
            }, "Save Payroll")
          )
        )
      : null
  );
}

export default Payroll;
