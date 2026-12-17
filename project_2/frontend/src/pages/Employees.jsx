
import { useState } from "react";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const addEmployee = () => {
    if (!name || !email) {
      alert("Please enter all details");
      return;
    }

    setEmployees([
      ...employees,
      { id: Date.now(), name, email }
    ]);

    setName("");
    setEmail("");
  };

  return (
    <div>
      <h1>Employee Management</h1>

      <input
        type="text"
        placeholder="Employee Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Employee Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={addEmployee}>Add Employee</button>

      <h3>Employee List</h3>

      {employees.map((emp) => (
        <div key={emp.id}>
          <p>{emp.name} - {emp.email}</p>
          <button
            onClick={() =>
              setEmployees(employees.filter((e) => e.id !== emp.id))
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Employees;

