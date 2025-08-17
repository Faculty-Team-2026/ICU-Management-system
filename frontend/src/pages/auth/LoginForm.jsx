import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Alert from "../../components/ui/Alert";
import "./LoginForm.css";

const MAX_ATTEMPTS = 3; // Maximum login attempts
const LOCKOUT_TIME = 30000; // Lockout time in milliseconds
const ROLES = [
  "Patient",
  "Doctor",
  "Manager",
  "Nurse",
  "Receptionist",
];

const LoginForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    userName: "",
    password: "",
    role: "", // Ensure no default is pre-selected
  });

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [isLockedOut, setIsLockedOut] = useState(false);
  const [lockoutTimer, setLockoutTimer] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Role-based redirect paths
  const roleRedirectPaths = {
    Patient: "/patient",
    Doctor: "/doctor",
    Manager: "/manager",
    Nurse: "/nurse",
    Receptionist: "/receptionist",
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Start lockout timer
  const startLockoutTimer = () => {
    setIsLockedOut(true);
    setLockoutTimer(LOCKOUT_TIME / 1000); // Convert to seconds
    const interval = setInterval(() => {
      setLockoutTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setLoginAttempts(0);
          setIsLockedOut(false);
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setIsLoading(true);

    if (isLockedOut) {
      setError("Too many failed attempts. Please wait.");
      setIsLoading(false);
      return;
    }

    if (!formData.role) {
      setError("Please select a role.");
      setIsLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3030/user/login-user",
        formData
      );

      if (response.status === 200) {
        // Store the auth token and user role
        localStorage.setItem("authToken", response.data.token);
        localStorage.setItem("userRole", formData.role);

        const userId = response.data.user.id; // Assuming the user object contains an `id` field
        setSuccessMessage("Login successful! Redirecting...");
        setLoginAttempts(0);

        // Get redirect path based on the selected role
        const redirectPath = roleRedirectPaths[formData.role] || "/login";

        // Redirect with user ID as a path parameter
        setTimeout(() => {
          navigate(`${redirectPath}/${userId}`);
        }, 1500);
      }
    } catch {
      setError("Login failed. Please check your credentials.");
      const newAttempts = loginAttempts + 1;
      setLoginAttempts(newAttempts);

      if (newAttempts >= MAX_ATTEMPTS) {
        setError("Too many failed attempts. Locking out...");
        startLockoutTimer();
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Redirect to register page
  const handleRegisterRedirect = () => {
    navigate("/register");
  };

  return (
    <div className="login-form">
      <h2>Welcome Back</h2>
      
      {/* Error Alert */}
      {error && (
        <Alert
          type="error"
          title="Login Error"
          message={error}
          onClose={() => setError("")}
          autoClose={true}
          duration={5000}
        />
      )}

      {/* Success Alert */}
      {successMessage && (
        <Alert
          type="success"
          title="Success"
          message={successMessage}
          autoClose={false}
        />
      )}

      <form onSubmit={handleSubmit}>
        {/* Username */}
        <div className="form-group">
          <label htmlFor="userName">Username</label>
          <input
            id="userName"
            type="text"
            name="userName"
            value={formData.userName}
            onChange={handleChange}
            required
            disabled={isLockedOut || isLoading}
            placeholder="Enter your username"
          />
        </div>

        {/* Password */}
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            disabled={isLockedOut || isLoading}
            placeholder="Enter your password"
          />
        </div>

        {/* Role Dropdown */}
        <div className="form-group">
          <label htmlFor="role">Role</label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
            required
            disabled={isLockedOut || isLoading}
          >
            <option value="" disabled>
              Select your role
            </option>
            {ROLES.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        {/* Submit Button */}
        <button type="submit" disabled={isLockedOut || isLoading}>
          {isLoading ? (
            <>
              <svg className="spinner" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12a9 9 0 11-6.219-8.56"/>
              </svg>
              Signing In...
            </>
          ) : isLockedOut ? (
            `Locked (${lockoutTimer}s)`
          ) : (
            "Sign In"
          )}
        </button>

        {/* Register Button */}
        <span className="account-message">Don&apos;t have an account?</span>
        <button
          type="button"
          className="register-button"
          onClick={handleRegisterRedirect}
          disabled={isLoading}
        >
          Create Account
        </button>
      </form>
    </div>
  );
};

export default LoginForm; 