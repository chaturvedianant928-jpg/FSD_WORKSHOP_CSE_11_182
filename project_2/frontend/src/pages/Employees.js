
import React, { useState } from "react";
import {
  Search,
  Plus,
  Users,
  Pencil,
  Trash2,
  X
} from "lucide-react";

const h = React.createElement;

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
    designation: ""
  });

  const filteredEmployees = employees.filter((employee) =>
    `${employee.name} ${employee.email} ${employee.department}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const addEmployee = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.email.trim() ||
        !form.department.trim() || !form.designation.trim()) {
      return;
    }

    setEmployees([
      ...employees,
      { ...form, id: Date.now(), status: "Active" }
    ]);

    setForm({
      name: "",
      email: "",
      department: "",
      designation: ""
    });

    setShowForm(false);
  };

  const deleteEmployee = (id) => {
    setEmployees(employees.filter((employee) => employee.id !== id));
  };

  return h(
    "main",
    { className: "employees-page" },

    h(
      "div",
      { className: "page-heading" },
      h(
        "div",
        null,
        h("p", { className: "page-eyebrow" }, "WORKFORCE"),
        h("h1", null, "Employee Management"),
        h("p", { className: "page-description" },
          "Manage employee information and organization records.")
      ),
      h("button", {
        className: "primary-button",
        onClick: () => setShowForm(true)
      }, h(Plus, { size: 18 }), " Add Employee")
    ),

    h(
      "section",
      { className: "dashboard-panel employee-panel" },
      h(
        "div",
        { className: "employee-toolbar" },
        h(
          "div",
          { className: "employee-count" },
          h(Users, { size: 20 }),
          h("span", null, `${employees.length} Employees`)
        ),
        h(
          "div",
          { className: "search-box" },
          h(Search, { size: 18 }),
          h("input", {
            type: "search",
            placeholder: "Search employees...",
            value: search,
            onChange: (event) => setSearch(event.target.value)
          })
        )
      ),

      h(
        "div",
        { className: "table-wrapper" },
        h(
          "table",
          { className: "employee-table" },
          h("thead", null,
            h("tr", null,
              ...["Employee", "Department", "Designation", "Status", "Actions"]
                .map((heading) => h("th", { key: heading }, heading))
            )
          ),
          h(
            "tbody",
            null,
            ...filteredEmployees.map((employee) =>
              h("tr", { key: employee.id },
                h("td", null,
                  h("strong", null, employee.name),
                  h("small", null, employee.email)
                ),
                h("td", null, employee.department),
                h("td", null, employee.designation),
                h("td", null,
                  h("span", { className: "status-badge active" }, employee.status)
                ),
                h("td", null,
                  h("button", {
                    className: "icon-button",
                    title: "Edit employee",
                    onClick: () => {
                      setForm({
                        name: employee.name,
                        email: employee.email,
                        department: employee.department,
                        designation: employee.designation
                      });
                      setEmployees(employees.filter((item) => item.id !== employee.id));
                      setShowForm(true);
                    }
                  }, h(Pencil, { size: 17 })),
                  h("button", {
                    className: "icon-button danger",
                    title: "Delete employee",
                    onClick: () => deleteEmployee(employee.id)
                  }, h(Trash2, { size: 17 }))
                )
              )
            )
          )
        ),

        filteredEmployees.length === 0
          ? h("div", { className: "empty-state" },
              h(Users, { size: 35 }),
              h("h3", null, "No employees found"),
              h("p", null, "Add an employee to get started.")
            )
          : null
      )
    ),

    showForm
      ? h(
          "div",
          { className: "modal-overlay" },
          h(
            "form",
            { className: "employee-form-modal", onSubmit: addEmployee },
            h("div", { className: "modal-heading" },
              h("h2", null, "Add Employee"),
              h("button", {
                type: "button",
                className: "icon-button",
                onClick: () => setShowForm(false)
              }, h(X, { size: 20 }))
            ),
            ...[
              ["name", "Full Name", "Enter employee name"],
              ["email", "Email Address", "Enter email address"],
              ["department", "Department", "Enter department"],
              ["designation", "Designation", "Enter designation"]
            ].map(([name, label, placeholder]) =>
              h("label", { className: "form-field", key: name },
                label,
                h("input", {
                  name,
                  value: form[name],
                  placeholder,
                  onChange: handleChange,
                  required: true,
                  type: name === "email" ? "email" : "text"
                })
              )
            ),
            h("button", {
              type: "submit",
              className: "primary-button"
            }, "Save Employee")
          )
        )
      : null
  );
}

export default Employees;
