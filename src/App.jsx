import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './routes/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import UnauthorizedPage from './pages/UnauthorizedPage';
import SuperAdminDashboard from './pages/SuperAdminDashboard';
import SubAdminDashboard from './pages/SubAdminDashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import StaffDashboard from './pages/StaffDashboard';
import PatientDashboard from './pages/PatientDashboard';
import Layout from './components/Layout';
import ManageBranches from './pages/ManageBranches';
import ManageAppointments from './pages/ManageAppointments';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        <Route
          path="/superadmin/*"
          element={<ProtectedRoute allowedRoles={["superadmin"]} />}
        >
          <Route
            path=""
            element={
              <Layout role="superadmin">
                <SuperAdminDashboard />
              </Layout>
            }
          />
          <Route
            path="branches"
            element={
              <Layout role="superadmin">
                <ManageBranches />
              </Layout>
            }
          />
          <Route
            path="appointments"
            element={
              <Layout role="superadmin">
                <ManageAppointments />
              </Layout>
            }
          />
        </Route>

        <Route
          path="/subadmin/*"
          element={<ProtectedRoute allowedRoles={["superadmin", "subadmin"]} />}
        >
          <Route path="" element={<SubAdminDashboard />} />
        </Route>

        <Route
          path="/doctor/*"
          element={<ProtectedRoute allowedRoles={["doctor"]} />}
        >
          <Route path="" element={<DoctorDashboard />} />
        </Route>

        <Route
          path="/staff/*"
          element={<ProtectedRoute allowedRoles={["staff"]} />}
        >
          <Route path="" element={<StaffDashboard />} />
        </Route>

        <Route
          path="/patient/*"
          element={<ProtectedRoute allowedRoles={["patient"]} />}
        >
          <Route path="" element={<PatientDashboard />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;