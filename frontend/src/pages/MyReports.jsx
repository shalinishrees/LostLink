
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Trash2,
  CheckCircle,
  Package,
  Pencil
} from "lucide-react";

import api from "../services/api";
import "../styles/items.css";
import "../styles/forms.css";

export default function MyReports() {

  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {

    async function fetchReports() {
      try {
        const response = await api.get("/items/my-reports");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.items;

        if (!Array.isArray(data)) {
          throw new Error("Invalid API response");
        }

        setReports(data);

      } catch (error) {
        setMessage(
          error.response?.data?.message ||
          "Unable to load your reports."
        );

      } finally {
        setLoading(false);
      }
    }

    fetchReports();

  }, []);

  async function deleteReport(id) {

    if (!window.confirm("Are you sure you want to delete this report?")) {
      return;
    }

    setMessage("");

    try {

      await api.delete(`/items/${id}`);

      setReports((previous) =>
        previous.filter((item) => item._id !== id)
      );

      setMessage("Report deleted successfully.");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to delete report."
      );
    }
  }

  async function resolveReport(id) {

    setMessage("");

    try {

      await api.put(`/items/${id}`, {
        status: "Resolved"
      });

      setReports((previous) =>
        previous.map((item) =>
          item._id === id
            ? { ...item, status: "Resolved" }
            : item
        )
      );

      setMessage("Report marked as resolved.");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to resolve report."
      );
    }
  }

  function startEdit(item) {

    setMessage("");

    setEditing({
      _id: item._id,
      title: item.title,
      category: item.category,
      location: item.location,
      description: item.description,
      date: item.date?.slice(0, 10) || "",
      contact: item.contact
    });
  }

  function handleEditChange(e) {

    setEditing((previous) => ({
      ...previous,
      [e.target.name]: e.target.value
    }));
  }

  async function saveEdit(e) {

    e.preventDefault();

    setSaving(true);
    setMessage("");

    try {

      const { _id, ...updatedData } = editing;

      await api.put(`/items/${_id}`, updatedData);

      setReports((previous) =>
        previous.map((item) =>
          item._id === _id
            ? { ...item, ...updatedData }
            : item
        )
      );

      setEditing(null);
      setMessage("Report updated successfully.");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to update report."
      );

    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="items-page">

      <div className="page-heading">
        <h1>My Reports</h1>
        <p>Manage your lost and found reports.</p>
      </div>

      <div className="container">

        {message && (
          <p className="form-message" role="status">
            {message}
          </p>
        )}

        {editing && (

          <div className="form-card report-card edit-card">

            <h2>Edit Report</h2>

            <form onSubmit={saveEdit}>

              <div className="form-group">
                <label htmlFor="edit-title">Item Name</label>
                <input
                  id="edit-title"
                  name="title"
                  value={editing.title}
                  onChange={handleEditChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-category">Category</label>

                <select
                  id="edit-category"
                  name="category"
                  value={editing.category}
                  onChange={handleEditChange}
                  required
                >
                  <option value="Electronics">Electronics</option>
                  <option value="Wallet">Wallet</option>
                  <option value="Keys">Keys</option>
                  <option value="Documents">Documents</option>
                  <option value="Bags">Bags</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Others">Others</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="edit-location">Location</label>
                <input
                  id="edit-location"
                  name="location"
                  value={editing.location}
                  onChange={handleEditChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-date">Date</label>
                <input
                  id="edit-date"
                  type="date"
                  name="date"
                  value={editing.date}
                  onChange={handleEditChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-description">Description</label>
                <textarea
                  id="edit-description"
                  name="description"
                  value={editing.description}
                  onChange={handleEditChange}
                  rows="4"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="edit-contact">Contact Email</label>
                <input
                  id="edit-contact"
                  type="email"
                  name="contact"
                  value={editing.contact}
                  onChange={handleEditChange}
                  required
                />
                <small className="field-note">
                  Use an approved contact email and avoid
                  sharing private contact information.
                </small>
              </div>

              <div className="report-actions">

                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={saving}
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  className="btn btn-outline"
                  disabled={saving}
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        )}

        {loading ? (

          <div className="empty-state">
            <h3>Loading your reports...</h3>
          </div>

        ) : reports.length === 0 ? (

          <div className="empty-state">

            <Package size={45} />

            <h3>No reports available</h3>

            <p>Your reported items will appear here.</p>

            <Link
              to="/report/lost"
              className="btn btn-primary"
            >
              Report an Item
            </Link>

          </div>

        ) : (

          <div className="reports-list">

            {reports.map((item) => (

              <div
                className="report-list-card"
                key={item._id}
              >

                <div className="report-list-info">

                  <span
                    className={`item-badge ${item.type.toLowerCase()}`}
                  >
                    {item.type}
                  </span>

                  <h3>{item.title}</h3>

                  <p>{item.location}</p>

                  <p>
                    Status: <strong>{item.status}</strong>
                  </p>

                </div>

                <div className="report-actions">

                  <Link
                    to={`/items/${item._id}`}
                    className="btn btn-outline"
                  >
                    View
                  </Link>

                  <button
                    className="btn edit-btn"
                    disabled={Boolean(editing)}
                    onClick={() => startEdit(item)}
                  >
                    <Pencil size={17} />
                    Edit
                  </button>

                  {item.status !== "Resolved" && (

                    <button
                      className="btn resolve-btn"
                      disabled={Boolean(editing)}
                      onClick={() => resolveReport(item._id)}
                    >
                      <CheckCircle size={17} />
                      Resolve
                    </button>

                  )}

                  <button
                    className="btn delete-btn"
                    disabled={Boolean(editing)}
                    onClick={() => deleteReport(item._id)}
                  >
                    <Trash2 size={17} />
                    Delete
                  </button>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}
