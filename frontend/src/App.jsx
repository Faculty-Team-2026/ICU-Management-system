import { BrowserRouter, Route, Routes } from "react-router-dom";

// Shared Pages
import PageNotFound from "./pages/shared/PageNotFound";
import LandingPage from "./pages/shared/LandingPage";

// Auth Pages
import LoginForm from "./pages/auth/LoginForm";
import RegistrationForm from "./pages/auth/RegisterForm";

// Admin Pages
import AdminPage from "./pages/admin/AdminPage";
import AddHospital from "./pages/adminPages/AddHospital";
import ViewAllHospital from "./pages/adminPages/ViewAllHospital";

// Manager Pages
import ManagerDashboard from "./pages/manager/ManagerDashboard";
import EmployeeManagement from "./pages/manager/EmployeeMgmt";
import Addicu from "./pages/managerPages/Addicu";

// Doctor Pages
import Doctor from "./pages/doctor/Doctor";

// Patient Pages
import UserHomeScreen from "./pages/patient/UserHomeScreen";
import PatientHomePage from "./pages/patient/PatientHomePage";
import UpdateMedicalDetails from "./pages/patient/UpdateMedicalDetails";

// Components
import PrivateRoute from "./pages/shared/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/register" element={<RegistrationForm />} />
        
        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <PrivateRoute requiredRole="Admin">
              <AdminPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/hospital/add"
          element={
            <PrivateRoute requiredRole="Admin">
              <AddHospital />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/hospital/view"
          element={
            <PrivateRoute requiredRole="Admin">
              <ViewAllHospital />
            </PrivateRoute>
          }
        />

        {/* Manager Routes */}
        <Route
          path="/manager/:id"
          element={
            <PrivateRoute requiredRole="Manager">
              <ManagerDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/manager/employees/:id"
          element={
            <PrivateRoute requiredRole="Manager">
              <EmployeeManagement />
            </PrivateRoute>
          }
        />
        <Route
          path="/manager/icu/:id"
          element={
            <PrivateRoute requiredRole="Manager">
              <Addicu />
            </PrivateRoute>
          }
        />

        {/* Doctor Routes */}
        <Route
          path="/doctor/:id"
          element={
            <PrivateRoute requiredRole="Doctor">
              <Doctor />
            </PrivateRoute>
          }
        />

        {/* Patient Routes */}
        <Route
          path="/patient/:id"
          element={
            <PrivateRoute requiredRole="Patient">
              <UserHomeScreen />
            </PrivateRoute>
          }
        />
        <Route
          path="/patient/profile/:userId/:icuId"
          element={
            <PrivateRoute requiredRole="Patient">
              <PatientHomePage />
            </PrivateRoute>
          }
        />
        <Route
          path="/patient/update/:userId/:icuId"
          element={
            <PrivateRoute requiredRole="Patient">
              <UpdateMedicalDetails />
            </PrivateRoute>
          }
        />

        {/* Legacy Routes for Backward Compatibility */}
        <Route path="/Login" element={<LoginForm />} />
        <Route path="/Register" element={<RegistrationForm />} />
        <Route path="/Admin" element={<AdminPage />} />
        <Route path="/Home" element={<UserHomeScreen />} />
        <Route path="/Addhospital" element={<AddHospital />} />
        <Route path="/ViewHospital" element={<ViewAllHospital />} />
        <Route path="/Addicu/:id" element={<Addicu />} />
        <Route path="/ManageEmployees/:id" element={<EmployeeManagement />} />
        <Route path="/UpdateDetails/:userId/:icuId" element={<UpdateMedicalDetails />} />
        <Route path="/Home/:id" element={<PrivateRoute requiredRole="Patient"><UserHomeScreen /></PrivateRoute>} />
        <Route path="/Doctor/:id" element={<PrivateRoute requiredRole="Doctor"><Doctor /></PrivateRoute>} />
        <Route path="/PatientProfile/:userId/:icuId" element={<PrivateRoute requiredRole="Patient"><PatientHomePage /></PrivateRoute>} />
        <Route path="/Manager/:id" element={<PrivateRoute requiredRole="Manager"><ManagerDashboard /></PrivateRoute>} />

        {/* 404 Route */}
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
