
import PropTypes from "prop-types";
import styles from "./Alert.module.css";

const Alert = ({ type = "info", message, onClose, show = true }) => {
  if (!show || !message) return null;

  const alertClass = `${styles.alert} ${styles[type]}`;

  return (
    <div className={alertClass} role="alert">
      <div className={styles.alertContent}>
        <span className={styles.message}>{message}</span>
        {onClose && (
          <button
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close alert"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

Alert.propTypes = {
  type: PropTypes.oneOf(["info", "success", "warning", "error"]),
  message: PropTypes.string.isRequired,
  onClose: PropTypes.func,
  show: PropTypes.bool
};

export default Alert; 