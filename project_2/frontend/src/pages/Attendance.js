
import React, { useState } from "react";
import {
  CalendarCheck,
  Clock,
  LogIn,
  LogOut,
  Search
} from "lucide-react";

const h = React.createElement;

function Attendance() {
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState("");

  const checkIn = () => {
    const now = new Date();

    setRecords([
      ...records,
      {
        id: Date.now(),
        employee: "Current Employee",
        date: now.toLocaleDateString(),
        checkIn: now.toLocaleTimeString(),
        checkOut: "—"
      }
    ]);
  };

  const checkOut = (id) => {
    const now = new Date();

    setRecords(records.map((record) =>
      record.id === id && record.checkOut === "—"
        ? { ...record, checkOut: now.toLocaleTimeString() }
        : record
    ));
  };

  const filteredRecords = records.filter((record) =>
    record.employee.toLowerCase().includes(search.toLowerCase())
  );

  return h(
    "main",
    { className: "attendance-page" },

    h("div", { className: "page-heading" },
      h("div", null,
        h("p", { className: "page-eyebrow" }, "TIME & ATTENDANCE"),
        h("h1", null, "Attendance Management"),
        h("p", { className: "page-description" },
          "Track employee check-in and check-out records.")
      )
    ),

    h("section", { className: "attendance-actions" },
      h("div", { className: "dashboard-panel attendance-action-card" },
        h("div", { className: "attendance-icon" },
          h(LogIn, { size: 23 })
        ),
        h("h3", null, "Check In"),
        h("p", null, "Record the start of your working day."),
        h("button", {
          className: "primary-button",
          onClick: checkIn
        }, "Check In Now")
      ),

      h("div", { className: "dashboard-panel attendance-action-card" },
        h("div", { className: "attendance-icon" },
          h(LogOut, { size: 23 })
        ),
        h("h3", null, "Check Out"),
        h("p", null, "Record the end of your working day."),
        h("span", { className: "attendance-note" },
          "Select Check Out on your active record below."
        )
      )
    ),

    h("section", { className: "dashboard-panel employee-panel" },
      h("div", { className: "employee-toolbar" },
        h("div", { className: "employee-count" },
          h(CalendarCheck, { size: 20 }),
          h("span", null, "Attendance Records")
        ),
        h("div", { className: "search-box" },
          h(Search, { size: 18 }),
          h("input", {
            type: "search",
            placeholder: "Search employee...",
            value: search,
            onChange: (event) => setSearch(event.target.value)
          })
        )
      ),

      h("div", { className: "table-wrapper" },
        h("table", { className: "employee-table" },
          h("thead", null,
            h("tr", null,
              ...["Employee", "Date", "Check In", "Check Out", "Action"]
                .map((heading) => h("th", { key: heading }, heading))
            )
          ),
          h("tbody", null,
            ...filteredRecords.map((record) =>
              h("tr", { key: record.id },
                h("td", null, h("strong", null, record.employee)),
                h("td", null, record.date),
                h("td", null, record.checkIn),
                h("td", null, record.checkOut),
                h("td", null,
                  record.checkOut === "—"
                    ? h("button", {
                        className: "primary-button",
                        onClick: () => checkOut(record.id)
                      }, h(Clock, { size: 15 }), " Check Out")
                    : h("span", { className: "status-badge active" }, "Completed")
                )
              )
            )
          )
        ),

        filteredRecords.length === 0
          ? h("div", { className: "empty-state" },
              h(CalendarCheck, { size: 35 }),
              h("h3", null, "No attendance records"),
              h("p", null, "Your attendance records will appear here.")
            )
          : null
      )
    )
  );
}

export default Attendance;
