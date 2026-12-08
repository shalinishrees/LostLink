
import { useState, useEffect } from "react";
import { Search } from "lucide-react";
import ItemCard from "../components/ItemCard";
import api from "../services/api";
import "../styles/items.css";

export default function BrowseItems() {

  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchItems() {
      try {
        const response = await api.get("/items");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.items;

        if (!Array.isArray(data)) {
          throw new Error("Invalid API response");
        }

        setItems(data);

      } catch {
        setError(
          "Unable to load items. Please check the backend connection."
        );

      } finally {
        setLoading(false);
      }
    }

    fetchItems();

  }, []);

  const filteredItems = items.filter((item) => {

    const matchesSearch =
      (item.title || "").toLowerCase().includes(search.toLowerCase()) ||
      (item.location || "").toLowerCase().includes(search.toLowerCase());

    const matchesType =
      type === "All" || item.type === type;

    const matchesCategory =
      category === "All" || item.category === category;

    return matchesSearch && matchesType && matchesCategory;
  });

  return (
    <section className="items-page">

      <div className="page-heading">
        <h1>Browse Items</h1>
        <p>
          Discover lost and found items in your community.
        </p>
      </div>

      <div className="container">

        <div className="filter-bar">

          <div className="search-box">

            <Search size={20} />

            <input
              type="text"
              aria-label="Search items"
              placeholder="Search by item name or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <select
            aria-label="Filter by type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="All">All Items</option>
            <option value="Lost">Lost Items</option>
            <option value="Found">Found Items</option>
          </select>

          <select
            aria-label="Filter by category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Electronics">Electronics</option>
            <option value="Wallet">Wallet</option>
            <option value="Keys">Keys</option>
            <option value="Documents">Documents</option>
            <option value="Bags">Bags</option>
            <option value="Accessories">Accessories</option>
            <option value="Others">Others</option>
          </select>

        </div>

        {loading ? (

          <div className="empty-state">
            <h3>Loading items...</h3>
          </div>

        ) : error ? (

          <div className="empty-state">
            <h3>Unable to load items</h3>
            <p>{error}</p>
          </div>

        ) : (

          <>
            <p className="results-count">
              Showing {filteredItems.length} item(s)
            </p>

            {filteredItems.length > 0 ? (

              <div className="items-grid">

                {filteredItems.map((item) => (
                  <ItemCard
                    key={item._id}
                    item={item}
                  />
                ))}

              </div>

            ) : (

              <div className="empty-state">
                <Search size={40} />
                <h3>No items found</h3>
                <p>Try a different search or filter.</p>
              </div>

            )}
          </>

        )}

      </div>

    </section>
  );
}
