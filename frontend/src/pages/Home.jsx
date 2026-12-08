
import { Link } from "react-router-dom";
import { Search, ClipboardList, Handshake } from "lucide-react";
import "../styles/home.css";

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container">

          <span className="hero-tag">
            Lost. Found. Reconnected.
          </span>

          <h1>
            Lost Something?
            <br />
            <span>Let's Find It Together.</span>
          </h1>

          <p>
            Report lost belongings, discover found items
            and reconnect with your community.
          </p>

          <div className="hero-buttons">
            <Link to="/report/lost" className="btn btn-primary">
              Report Lost Item
            </Link>

            <Link to="/report/found" className="btn btn-outline">
              Report Found Item
            </Link>
          </div>

        </div>
      </section>

      <section className="features container">

        <h2>How LostLink Works</h2>

        <p className="section-description">
          Find your belongings in three simple steps.
        </p>

        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">
              <ClipboardList size={30} />
            </div>
            <h3>Report</h3>
            <p>Submit details about a lost or found item.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Search size={30} />
            </div>
            <h3>Search</h3>
            <p>Browse reported items to find your belongings.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">
              <Handshake size={30} />
            </div>
            <h3>Reconnect</h3>
            <p>Contact the reporter and recover your item.</p>
          </div>

        </div>

        <Link to="/browse" className="btn btn-primary browse-btn">
          Browse All Items
        </Link>

      </section>
    </>
  );
}
