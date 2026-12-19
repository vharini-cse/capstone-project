import "./App.css";
import React, { useEffect, useState } from "react";
import {
  BrowserRouter,
  NavLink,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Login from "./components/user/Login";
import ReportForm from "./components/user/ReportForm";
import MyReports from "./components/user/MyReports";
import AdminDashboard from "./components/admin/AdminDashboard";
import {
  getAllReports,
  updateReportStatus,
  deleteReport,
} from "./services/apiService";
import "./App.css";

function App() {
  const [reports, setReports] = useState([]);
  const [adminError, setAdminError] = useState("");

  useEffect(() => {
    let isMounted = true;

    async function loadReports() {
      try {
        const response = await getAllReports();

        if (isMounted) {
          setReports(response.data);
        }
      } catch (error) {
        if (isMounted) {
          setAdminError(
            error.response?.data?.message ||
              "Could not load reports. Check that the backend is running."
          );
        }
      }
    }

    loadReports();

    return () => {
      isMounted = false;
    };
  }, []);

  function handleAddReport(newReport) {
    setReports((currentReports) => [newReport, ...currentReports]);
  }

  async function handleUpdateStatus(reportId, newStatus) {
    try {
      const response = await updateReportStatus(reportId, newStatus);

      setReports((currentReports) =>
        currentReports.map((report) =>
          report._id === reportId
            ? { ...report, status: response.data.status }
            : report
        )
      );
    } catch (error) {
      window.alert(
        error.response?.data?.message || "Could not update the report status."
      );
    }
  }

  async function handleDeleteReport(reportId) {
    try {
      await deleteReport(reportId);

      setReports((currentReports) =>
        currentReports.filter((report) => report._id !== reportId)
      );
    } catch (error) {
      window.alert(
        error.response?.data?.message || "Could not delete the report."
      );
    }
  }

  return (
    <BrowserRouter>
      <div className="app">
        <header className="app-header">
          <h1>Smart Waste Management</h1>

          <nav>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/report">Report Garbage</NavLink>
            <NavLink to="/my-reports">My Reports</NavLink>
            <NavLink to="/admin">Admin Dashboard</NavLink>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/login" element={<Login />} />

            <Route
              path="/report"
              element={<ReportForm onAddReport={handleAddReport} />}
            />

            <Route path="/my-reports" element={<MyReports />} />

            <Route
              path="/admin"
              element={
                <>
                  {adminError && <p role="alert">{adminError}</p>}
                  <AdminDashboard
                    reports={reports}
                    onUpdateStatus={handleUpdateStatus}
                    onDeleteReport={handleDeleteReport}
                  />
                </>
              }
            />

            <Route
              path="*"
              element={<Navigate to="/report" replace />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;