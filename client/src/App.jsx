import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import RoleDashboard from "./pages/RoleDashboard";
import ProtectedRoute from "./utils/ProtectedRoute";
import ResetRequest from "./pages/ResetRequest";   // 👈 add this
import ResetPassword from "./pages/ResetPassword"; // 👈 add this
import { Toaster } from "sonner";

export default function App() {
  return (
    <BrowserRouter>
      <Toaster richColors position="top-right" />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* 🔑 Password reset routes */}
        <Route path="/reset-request" element={<ResetRequest />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <RoleDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
