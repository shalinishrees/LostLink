
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Package,
  MapPin,
  CalendarDays,
  Mail
} from "lucide-react";

import api from "../services/api";
import "../styles/items.css";

export default function ItemDetails() {

  const { id } = useParams();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchItem() {

      setLoading(true);
      setError("");

      try {

        const response = await api.get(`/items/${id}`);

        const data = response.data?.item || response.data;

        if (!data || !data._id) {
          throw new Error("Invalid item response");
        }

        setItem(data);

      } catch (error) {

        setError(
          error.response?.data?.message ||
          "Unable to load item details."
        );

      } finally {

        setLoading(false);

      }
    }

    fetchItem();

  }, [id]);

  if (loading) {
    return (
      <div className="empty-state">
        <h3>Loading item details...</h3>
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="empty-state">

        <h2>{error || "Item not found"}</h2>

        <Link to="/browse" className="btn btn-primary">
          Back to Browse
        </Link>

      </div>
    );
  }

  return (
    <section className="items-page">

      <div className="page-heading">

        <h1>Item Details</h1>

        <p>View information about the reported item.</p>

      </div>

      <div className="container">

        <div className="details-card">

          <div className="details-image">
            <Package size={90} />
          </div>

          <div className="details-content">

            <span
              className={`item-badge ${item.type.toLowerCase()}`}
            >
              {item.type}
            </span>

            <h2>{item.title}</h2>

            <p className="item-category">
              {item.category}
            </p>

            <p className="item-info">
              <MapPin size={18} />
              {item.location}
            </p>

            <p className="item-info">
              <CalendarDays size={18} />
              {new Date(item.date).toLocaleDateString("en-IN")}
            </p>

            <p>
              Status: <strong>{item.status}</strong>
            </p>

            <hr />

            <h3>Description</h3>

            <p>{item.description}</p>

            <h3>Contact Information</h3>

            <p className="item-info">
              <Mail size={18} />
              {item.contact}
            </p>

            <Link to="/browse" className="btn btn-outline">
              Back to Browse
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}
