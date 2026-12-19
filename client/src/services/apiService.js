import axios from "axios";

const API_URL = "http://localhost:5000/api";

export function createReport(reportData) {
  return axios.post(`${API_URL}/reports`, reportData);
}

export function getReportsByEmail(email) {
  const encodedEmail = encodeURIComponent(email.trim());
  return axios.get(`${API_URL}/reports/user/${encodedEmail}`);
}

export function getAllReports() {
  return axios.get(`${API_URL}/reports`);
}

export function updateReportStatus(reportId, status) {
  return axios.patch(`${API_URL}/reports/${reportId}/status`, { status });
}

export function deleteReport(reportId) {
  return axios.delete(`${API_URL}/reports/${reportId}`);
}