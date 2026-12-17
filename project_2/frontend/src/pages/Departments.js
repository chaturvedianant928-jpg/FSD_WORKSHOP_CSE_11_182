
import React, { useState } from "react";
import {
  Building2,
  Plus,
  Search,
  Pencil,
  Trash2,
  X
} from "lucide-react";

const h = React.createElement;

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    manager: ""
  });

  const filteredDepartments = departments.filter((department) =>
    `${department.name} ${department.manager}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm({ name: "", description: "", manager: "" });
    setShowForm(true);
  };

  const saveDepartment = (event) => {
    event.preventDefault();

    if (editingId !== null) {
      setDepartments(departments.map((department) =>
        department.id === editingId
          ? { ...form, id: editingId }
          : department
      ));
    } else {
      setDepartments([
        ...departments,
        { ...form, id: Date.now() }
      ]);
    }

    setShowForm(false);
    setEditingId(null);
    setForm({ name: "", description: "", manager: "" });
  };

  const editDepartment = (department) => {
    setEditingId(department.id);
    setForm({
      name: department.name,
      description: department.description,
      manager: department.manager
    });
    setShowForm(true);
  };

  const deleteDepartment = (id) => {
    setDepartments(departments.filter((department) => department.id !== id));
  };

  return h(
    "main",
    { className: "departments-page" },

    h("div", { className: "page-heading" },
      h("div", null,
        h("p", { className: "page-eyebrow" }, "ORGANIZATION"),
        h("h1", null, "Department Management"),
        h("p", { className: "page-description" },
          "Organize departments and manage department information.")
      ),
      h("button", {
        className: "primary-button",
        onClick: openAddForm
      }, h(Plus, { size: 18 }), " Add Department")
    ),

    h("section", { className: "dashboard-panel employee-panel" },
      h("div", { className: "employee-toolbar" },
        h("div", { className: "employee-count" },
          h(Building2, { size: 20 }),
          h("span", null, `${departments.length} Departments`)
        ),
        h("div", { className: "search-box" },
          h(Search, { size: 18 }),
          h("input", {
            type: "search",
            placeholder: "Search departments...",
            value: search,
            onChange: (event) => setSearch(event.target.value)
          })
        )
      ),

      h("div", { className: "table-wrapper" },
        h("table", { className: "employee-table" },
          h("thead", null,
            h("tr", null,
              ...["Department", "Description", "Department Manager", "Actions"]
                .map((heading) => h("th", { key: heading }, heading))
            )
          ),
          h("tbody", null,
            ...filteredDepartments.map((department) =>
              h("tr", { key: department.id },
                h("td", null, h("strong", null, department.name)),
                h("td", null, department.description || "—"),
                h("td", null, department.manager || "Not assigned"),
                h("td", null,
                  h("button", {
                    className: "icon-button",
                    title: "Edit department",
                    onClick: () => editDepartment(department)
                  }, h(Pencil, { size: 17 })),
                  h("button", {
                    className: "icon-button danger",
                    title: "Delete department",
                    onClick: () => deleteDepartment(department.id)
                  }, h(Trash2, { size: 17 }))
                )
              )
            )
          )
        ),

        filteredDepartments.length === 0
          ? h("div", { className: "empty-state" },
              h(Building2, { size: 35 }),
              h("h3", null, "No departments found"),
              h("p", null, "Create your first department to get started.")
            )
          : null
      )
    ),

    showForm
      ? h("div", { className: "modal-overlay" },
          h("form", {
            className: "employee-form-modal",
            onSubmit: saveDepartment
          },
            h("div", { className: "modal-heading" },
              h("h2", null, editingId ? "Edit Department" : "Add Department"),
              h("button", {
                type: "button",
                className: "icon-button",
                onClick: () => setShowForm(false)
              }, h(X, { size: 20 }))
            ),

            ...[
              ["name", "Department Name", "Enter department name"],
              ["description", "Description", "Enter department description"],
              ["manager", "Department Manager", "Enter manager name"]
            ].map(([name, label, placeholder]) =>
              h("label", { className: "form-field", key: name },
                label,
                h("input", {
                  name,
                  value: form[name],
                  placeholder,
                  onChange: handleChange,
                  required: name === "name"
                })
              )
            ),

            h("button", {
              type: "submit",
              className: "primary-button"
            }, editingId ? "Update Department" : "Save Department")
          )
        )
      : null
  );
}

export default Departments;
