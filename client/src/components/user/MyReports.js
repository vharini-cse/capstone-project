import React, { useState } from "react";
import { getReportsByEmail } from "../../services/apiService";

function MyReports() {
  const [email, setEmail] = useState("");
  const [reports, setReports] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSearch(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setReports([]);
    setHasSearched(true);

    try {
      const response = await getReportsByEmail(email);
      setReports(response.data);

      if (response.data.length === 0) {
        setMessage("No reports found for this email.");
      }
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Could not load reports. Check that the backend is running."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="page">
      <h2>My Reports</h2>

      <form className="search-form" onSubmit={handleSearch}>
        <label>
          Email used to submit the report
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "View My Reports"}
        </button>
      </form>

      {message && <p>{message}</p>}

      {hasSearched && reports.length > 0 && (
        <div className="report-list">
          {reports.map((report) => (
            <article className="report-card" key={report._id}>
              <h3>Waste Report</h3>
              <p><strong>Area:</strong> {report.area}</p>
              <p><strong>Landmark:</strong> {report.landmark}</p>
              <p><strong>Description:</strong> {report.description}</p>
              <p><strong>Waste type:</strong> {report.wasteType}</p>
              <p><strong>Status:</strong> {report.status}</p>
              <p>
                <strong>Date:</strong>{" "}
                {new Date(report.date).toLocaleDateString()}
              </p>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default MyReports;