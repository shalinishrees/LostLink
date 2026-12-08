
import { useState } from "react";
import { Search } from "lucide-react";
import ItemCard from "../components/ItemCard";
import "../styles/items.css";


// eslint-disable-next-line react-refresh/only-export-components
export const sampleItems = [
  {
    _id: "1",
    title: "Black Wallet",
    category: "Wallet",
    type: "Lost",
    location: "College Library",
    date: "2026-12-07",
    description: "Black leather wallet lost near the library.",
    contact: "demo1@example.com",
    status: "Open"
  },
  {
    _id: "2",
    title: "Silver Keys",
    category: "Keys",
    type: "Found",
    location: "Parking Area",
    date: "2026-12-08",
    description: "A set of silver keys found near the parking area.",
    contact: "demo2@example.com",
    status: "Open"
  },
  {
    _id: "3",
    title: "Blue Backpack",
    category: "Bags",
    type: "Lost",
    location: "College Canteen",
    date: "2026-12-06",
    description: "Blue backpack containing notebooks.",
    contact: "demo3@example.com",
    status: "Open"
  }
];


export default function BrowseItems() {

  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [category, setCategory] = useState("All");

  const filteredItems = sampleItems.filter((item) => {

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());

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
        <p>Discover lost and found items in your community.</p>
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
            aria-label="Filter by item type"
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

        <p className="results-count">
          Showing {filteredItems.length} item(s)
        </p>

        {filteredItems.length > 0 ? (

          <div className="items-grid">

            {filteredItems.map((item) => (
              <ItemCard key={item._id} item={item} />
            ))}

          </div>

        ) : (

          <div className="empty-state">
            <Search size={40} />
            <h3>No items found</h3>
            <p>Try a different search or filter.</p>
          </div>

        )}

      </div>

    </section>
  );
}
