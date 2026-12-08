
import { Link } from "react-router-dom";
import { Package, MapPin, CalendarDays } from "lucide-react";

export default function ItemCard({ item }) {
  return (
    <div className="item-card">

      <div className="item-image">
        <Package size={48} />
      </div>

      <div className="item-content">

        <span className={`item-badge ${item.type.toLowerCase()}`}>
          {item.type}
        </span>

        <h3>{item.title}</h3>

        <p className="item-category">
          {item.category}
        </p>

        <p className="item-info">
          <MapPin size={16} />
          {item.location}
        </p>

        <p className="item-info">
          <CalendarDays size={16} />
          {new Date(item.date).toLocaleDateString("en-IN")}
        </p>

        <Link
          to={`/items/${item._id}`}
          className="btn btn-outline item-btn"
        >
          View Details
        </Link>

      </div>
    </div>
  );
}
