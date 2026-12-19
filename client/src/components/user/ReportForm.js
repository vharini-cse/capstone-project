import React, { useState } from "react";
import { createReport } from "../../services/apiService";

function ReportForm({ onAddReport }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    area: "",
    landmark: "",
    description: "",
    wasteType: "Household",
  });

  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");

    if (formData.description.trim().length < 10) {
      setMessage("Description must be at least 10 characters.");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await createReport(formData);

      onAddReport({
        ...response.data,
        name: formData.name,
        email: formData.email,
      });

      setMessage("Your report was saved successfully.");

      setFormData({
        name: "",
        email: "",
        area: "",
        landmark: "",
        description: "",
        wasteType: "Household",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Could not save the report. Check that the backend is running."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="page">
      <h2>Report a Garbage Problem</h2>

      <form className="report-form" onSubmit={handleSubmit}>
        <label>
          Your name
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Your email
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Area
          <input
            name="area"
            value={formData.area}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Landmark
          <input
            name="landmark"
            value={formData.landmark}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Description
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            minLength={10}
            required
          />
        </label>

        <label>
          Waste type
          <select
            name="wasteType"
            value={formData.wasteType}
            onChange={handleChange}
          >
            <option>Household</option>
            <option>Plastic</option>
            <option>Construction</option>
            <option>Other</option>
          </select>
        </label>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit Report"}
        </button>
      </form>

      {message && <p>{message}</p>}
    </section>
  );
}

export default ReportForm;