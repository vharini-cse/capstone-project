import React from "react";

function AdminReportList({ reports, onUpdateStatus, onDeleteReport }) {
  if (reports.length === 0) {
    return <p>No reports to display.</p>;
  }

  return (
    <div className="report-list">
      {reports.map((report) => {
        const reporterName =
          report.reportedBy?.name || report.name || "Unknown";
        const reporterEmail =
          report.reportedBy?.email || report.email || "No email";

        return (
          <article className="report-card" key={report._id}>
            <h3>Waste Report</h3>
            <p><strong>Area:</strong> {report.area}</p>
            <p><strong>Reporter:</strong> {reporterName}</p>
            <p><strong>Email:</strong> {reporterEmail}</p>
            <p><strong>Landmark:</strong> {report.landmark}</p>
            <p><strong>Description:</strong> {report.description}</p>
            <p><strong>Waste type:</strong> {report.wasteType}</p>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(report.date).toLocaleDateString()}
            </p>

            <label>
              Status
              <select
                value={report.status}
                onChange={(event) =>
                  onUpdateStatus(report._id, event.target.value)
                }
              >
                <option value="Reported">Reported</option>
                <option value="In Progress">In Progress</option>
                <option value="Collected">Collected</option>
              </select>
            </label>

            <p><strong>Current status:</strong> {report.status}</p>

            <button
              type="button"
              onClick={() => {
                if (window.confirm("Delete this report?")) {
                  onDeleteReport(report._id);
                }
              }}
            >
              Delete Report
            </button>
          </article>
        );
      })}
    </div>
  );
}

export default AdminReportList;