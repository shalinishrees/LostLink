
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ReportItem from "./pages/ReportItem";
import BrowseItems from "./pages/BrowseItems";
import ItemDetails from "./pages/ItemDetails";
import MyReports from "./pages/MyReports";

function ProtectedRoute({ children }) {

  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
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

            <Route path="/browse" element={<BrowseItems />} />

            <Route path="/items/:id" element={<ItemDetails />} />

            <Route
              path="/report/lost"
              element={
                <ProtectedRoute>
                  <ReportItem key="lost" type="Lost" />
                </ProtectedRoute>
              }
            />

            <Route
              path="/report/found"
              element={
                <ProtectedRoute>
                  <ReportItem key="found" type="Found" />
                </ProtectedRoute>
              }
            />

            <Route
              path="/my-reports"
              element={
                <ProtectedRoute>
                  <MyReports />
                </ProtectedRoute>
              }
            />

            <Route
              path="*"
              element={
                <div className="empty-state">
                  <h1>404 - Page Not Found</h1>
                </div>
              }
            />

          </Routes>
        </main>

        <Footer />

      </div>

    </BrowserRouter>
  );
}
