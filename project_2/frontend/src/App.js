
import React from "react";
import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Departments from "./pages/Departments";
import Attendance from "./pages/Attendance";
import Leaves from "./pages/Leaves";
import Payroll from "./pages/Payroll";

const h = React.createElement;

function App() {
  return h(
    "div",
    { className: "app" },

    h(Sidebar),

    h("div", { className: "main" },
      h(Navbar),

      h("div", { className: "page-container" },
        h(Routes, null,
          h(Route, {
            path: "/",
            element: h(Dashboard)
          }),
          h(Route, {
            path: "/employees",
            element: h(Employees)
          }),
          h(Route, {
            path: "/departments",
            element: h(Departments)
          }),
          h(Route, {
            path: "/attendance",
            element: h(Attendance)
          }),
          h(Route, {
            path: "/leaves",
            element: h(Leaves)
          }),
          h(Route, {
            path: "/payroll",
            element: h(Payroll)
          }),
          h(Route, {
            path: "*",
            element: h(Navigate, { to: "/", replace: true })
          })
        )
      )
    )
  );
}

export default App;
