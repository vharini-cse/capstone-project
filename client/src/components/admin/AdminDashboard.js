import React, { useState } from "react";
import AdminReportList from "./AdminReportList";

const statuses = ["Reported", "In Progress", "Collected"];

function AdminDashboard({
  reports = [],
  onUpdateStatus,
  onDeleteReport,
}) {
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredReports =
    statusFilter === "All"
      ? reports
      : reports.filter((report) => report.status === statusFilter);

  return (
    <section className="page">
      <h2>Admin Dashboard</h2>

      <div className="status-counts">
        {statuses.map((status) => {
          const count = reports.filter(
            (report) => report.status === status
          ).length;

          return (
            <div className="status-count" key={status}>
              <strong>{status}</strong>
              <span>{count}</span>
            </div>
          );
        })}
      </div>

      <label>
        Filter by status
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="All">All reports</option>
          {statuses.map((status) => (
            <option value={status} key={status}>
              {status}
            </option>
          ))}
        </select>
      </label>

      <AdminReportList
        reports={filteredReports}
        onUpdateStatus={onUpdateStatus}
        onDeleteReport={onDeleteReport}
      />
    </section>
  );
}

export default AdminDashboard;