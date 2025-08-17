import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import styles from "./UpdateMedicalDetails.module.css";

function UpdateMedicalDetails() {
  const { userId, icuId } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    medicalHistory: "",
    currentMedications: "",
    allergies: "",
    emergencyContact: ""
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await axios.put(`http://localhost:5000/api/patients/${userId}/${icuId}`, formData);
      navigate(`/patient/profile/${userId}/${icuId}`);
    } catch (err) {
      console.error("Error updating medical details:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className={styles.updateContainer}>
      <h1>Update Medical Details</h1>
      <form onSubmit={handleSubmit} className={styles.updateForm}>
        <div className={styles.formGroup}>
          <label>Medical History:</label>
          <textarea
            name="medicalHistory"
            value={formData.medicalHistory}
            onChange={handleChange}
            rows="4"
          />
        </div>
        <div className={styles.formGroup}>
          <label>Current Medications:</label>
          <textarea
            name="currentMedications"
            value={formData.currentMedications}
            onChange={handleChange}
            rows="3"
          />
        </div>
        <div className={styles.formGroup}>
          <label>Allergies:</label>
          <input
            type="text"
            name="allergies"
            value={formData.allergies}
            onChange={handleChange}
          />
        </div>
        <div className={styles.formGroup}>
          <label>Emergency Contact:</label>
          <input
            type="text"
            name="emergencyContact"
            value={formData.emergencyContact}
            onChange={handleChange}
          />
        </div>
        <button type="submit" disabled={loading}>
          {loading ? "Updating..." : "Update Details"}
        </button>
      </form>
    </div>
  );
}

export default UpdateMedicalDetails; 