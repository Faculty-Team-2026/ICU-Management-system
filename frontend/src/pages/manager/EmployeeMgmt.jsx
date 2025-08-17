import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import styles from "./EmployeeMgmt.module.css";

function EmployeeMgmt() {
  const { id } = useParams();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/employees/manager/${id}`);
        setEmployees(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching employees:", err);
        setLoading(false);
      }
    };

    fetchEmployees();
  }, [id]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className={styles.employeeMgmtContainer}>
      <h1>Employee Management</h1>
      <div className={styles.employeesList}>
        {employees.map((employee) => (
          <div key={employee._id} className={styles.employeeCard}>
            <h3>{employee.firstName} {employee.lastName}</h3>
            <p><strong>Role:</strong> {employee.role}</p>
            <p><strong>Email:</strong> {employee.email}</p>
            <p><strong>Phone:</strong> {employee.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EmployeeMgmt; 