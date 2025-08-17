import { Link } from "react-router-dom";
import styles from "./AdminPage.module.css";

function AdminPage() {
  return (
    <div className={styles.adminPageContainer}>
      <h1>Admin Dashboard</h1>
      <div className={styles.adminCards}>
        <Link to="/admin/hospital/add" className={styles.adminCard}>
          <h3>Add Hospital</h3>
        </Link>
        <Link to="/admin/hospital/view" className={styles.adminCard}>
          <h3>View All Hospitals</h3>
        </Link>
      </div>
    </div>
  );
}

export default AdminPage; 