
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ClipboardList } from "lucide-react";
import api from "../services/api";
import "../styles/forms.css";

export default function ReportItem({ type }) {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    category: "",
    description: "",
    location: "",
    date: "",
    contact: ""
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setMessage("");
    setLoading(true);

    try {
      await api.post("/items", {
        ...form,
        type: type
      });

      navigate("/my-reports");

    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Unable to submit report. Please try again."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="form-page">

      <div className="form-card report-card">

        <div className="form-icon">
          <ClipboardList size={30} />
        </div>

        <h1>Report {type} Item</h1>

        <p className="form-subtitle">
          Enter the details of the {type.toLowerCase()} item.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="title">Item Name</label>

            <input
              id="title"
              name="title"
              type="text"
              placeholder="Eg: Black Wallet"
              value={form.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-row">

            <div className="form-group">
              <label htmlFor="category">Category</label>

              <select
                id="category"
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category</option>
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
              <label htmlFor="date">Date</label>

              <input
                id="date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>

            <input
              id="location"
              name="location"
              type="text"
              placeholder="Eg: College Library"
              value={form.location}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>

            <textarea
              id="description"
              name="description"
              placeholder="Describe the item, colour and other details..."
              rows="4"
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact">Contact Email</label>

            <input
              id="contact"
              name="contact"
              type="email"
              placeholder="Enter a contact email"
              value={form.contact}
              onChange={handleChange}
              required
            />

            <small className="field-note">
              Use an approved contact email, such as a
              campus lost-and-found email. Avoid sharing
              private contact information publicly.
            </small>
          </div>

          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary form-btn"
            disabled={loading}
          >
            {loading
              ? "Submitting..."
              : `Submit ${type} Report`}
          </button>

        </form>

      </div>

    </section>
  );
}
