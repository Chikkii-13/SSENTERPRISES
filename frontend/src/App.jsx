import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PODManagement from "./pages/PODManagement";
import ShipmentRecords from "./pages/ShipmentRecords";
import Services from "./pages/Services";

import AppLayout from "./components/layout/AppLayout";

export default function App() {
  const isLoggedIn =
    localStorage.getItem("swifttrack_logged_in") === "true";

  return (
    <Routes>

      <Route path="/login" element={<Login />} />

      <Route
        path="/"
        element={
          isLoggedIn
            ? <AppLayout />
            : <Navigate to="/login" />
        }
      >

        <Route index element={<Dashboard />} />

        <Route
          path="pod-entry"
          element={<PODManagement />}
        />

        <Route
          path="records"
          element={<ShipmentRecords />}
        />

        <Route
          path="services"
          element={<Services />}
        />

      </Route>

      <Route path="*" element={<Navigate to="/" />} />

    </Routes>
  );
}