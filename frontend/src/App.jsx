import BrowseItems from "./pages/BrowseItems";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ReportItem from "./pages/ReportItem";

function Placeholder({ title }) {
  return (
    <div className="container" style={{ padding: "60px 0" }}>
      <h1>{title}</h1>
      <p>This page is under development.</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>

      <div className="app">

        <Navbar />

        <main>

          <Routes>

            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route path="/register" element={<Register />} />

            <Route
              path="/report/lost"
              element={<ReportItem type="Lost" />}
            />

            <Route
              path="/report/found"
              element={<ReportItem type="Found" />}
            />

            <Route path="/browse" element={<BrowseItems />} />

            <Route
              path="/my-reports"
              element={<Placeholder title="My Reports" />}
            />

            <Route
              path="*"
              element={<Placeholder title="Page Not Found" />}
            />

          </Routes>

        </main>

        <Footer />

      </div>

    </BrowserRouter>
  );
}
