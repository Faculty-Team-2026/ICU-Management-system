import { useParams } from "react-router-dom";
import DashboardCard from "../../components/dashboard/DashboardCard";
import styles from "./ManagerDashboard.module.css";

function ManagerDashboard() {
  const { id } = useParams();

  return (
    <div className={styles.adminPageContainer}>
      {/* Dashboard Header */}
      <div className={styles.dashboardHeader}>
        <h1 className={styles.dashboardTitle}>
          Welcome, Manager!
        </h1>
        <p className={styles.dashboardSubtitle}>
          Manage your ICU operations efficiently with our comprehensive dashboard
        </p>
      </div>

      {/* Dashboard Stats */}
      <div className={styles.dashboardStats}>
        <div className={styles.statCard}>
          <div className={styles.statNumber}>12</div>
          <div className={styles.statLabel}>Active ICUs</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNumber}>45</div>
          <div className={styles.statLabel}>Total Patients</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNumber}>28</div>
          <div className={styles.statLabel}>Staff Members</div>
        </div>
        <div className={styles.statCard}>
          <div className={styles.statNumber}>8</div>
          <div className={styles.statLabel}>Pending Requests</div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className={styles.quickActions}>
        <h2 className={styles.quickActionsTitle}>Quick Actions</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--space-8)' }}>
          <DashboardCard
            title="Manage ICUs"
            icon="🏨"
            color={styles.colorLightgreen}
            route={`/manager/icu/${id}`}
          />
          <DashboardCard
            title="Manage Employees"
            icon="👨‍⚕️"
            color={styles.colorLightred}
            route={`/manager/employees/${id}`}
          />
          <DashboardCard
            title="Vacation Requests"
            icon="🌴"
            color={styles.colorLightpurple}
            route={`/manager/vacation/${id}`}
          />
        </div>
      </div>
    </div>
  );
}

export default ManagerDashboard; 