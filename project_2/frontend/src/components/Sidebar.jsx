import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>EMS Portal</h2>

      <ul>
        <li><NavLink to="/">Dashboard</NavLink></li>
        <li><NavLink to="/employees">Employees</NavLink></li>
        <li><NavLink to="/departments">Departments</NavLink></li>
        <li><NavLink to="/attendance">Attendance</NavLink></li>
        <li><NavLink to="/leaves">Leaves</NavLink></li>
      </ul>
    </div>
  );
}

export default Sidebar;