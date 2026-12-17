
function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Dashboard</h1>
      <p>Welcome to Employee Management System</p>

      <div className="cards">
        <div className="card">
          <h3>Total Employees</h3>
          <h2>0</h2>
        </div>

        <div className="card">
          <h3>Departments</h3>
          <h2>0</h2>
        </div>

        <div className="card">
          <h3>Attendance</h3>
          <h2>0</h2>
        </div>

        <div className="card">
          <h3>Leave Requests</h3>
          <h2>0</h2>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
