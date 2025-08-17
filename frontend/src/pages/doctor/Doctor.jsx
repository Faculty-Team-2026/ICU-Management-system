import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import styles from "./Doctor.module.css";

function Doctor() {
  const { id } = useParams();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/patients/doctor/${id}`);
        setPatients(response.data);
        setLoading(false);
      } catch {
        setError("Failed to fetch patients");
        setLoading(false);
      }
    };

    fetchPatients();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className={styles.doctorContainer}>
      <h1>Doctor Dashboard</h1>
      <div className={styles.patientsList}>
        {patients.map((patient) => (
          <div key={patient._id} className={styles.patientCard}>
            <h3>{patient.firstName} {patient.lastName}</h3>
            <p>ICU: {patient.icuId}</p>
            <p>Status: {patient.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Doctor; 