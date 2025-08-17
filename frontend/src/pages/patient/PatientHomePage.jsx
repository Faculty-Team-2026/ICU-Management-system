import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import styles from "./PatientHomePage.module.css";

function PatientHomePage() {
  const { userId, icuId } = useParams();
  const [patient, setPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPatient = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/patients/${userId}/${icuId}`);
        setPatient(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching patient:", err);
        setLoading(false);
      }
    };

    fetchPatient();
  }, [userId, icuId]);

  if (loading) return <div>Loading...</div>;
  if (!patient) return <div>Patient not found</div>;

  return (
    <div className={styles.patientHomeContainer}>
      <h1>Patient Profile</h1>
      <div className={styles.patientInfo}>
        <h2>{patient.firstName} {patient.lastName}</h2>
        <p><strong>ICU ID:</strong> {patient.icuId}</p>
        <p><strong>Status:</strong> {patient.status}</p>
        <p><strong>Admission Date:</strong> {new Date(patient.admissionDate).toLocaleDateString()}</p>
      </div>
    </div>
  );
}

export default PatientHomePage; 