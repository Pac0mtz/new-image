import { Routes, Route, Link } from "react-router";
import Home from "./pages/Home";
import ServicePage from "./pages/ServicePage";
import BookPage from "./pages/BookPage";
import AdminPage from "./pages/AdminPage";
import Header from "./components/Header";
import Footer from "./components/Footer";

function NotFound() {
  return (
    <div>
      <Header home={false} />
      <main style={{ padding: "180px 24px 120px", textAlign: "center" }}>
        <h1 className="serif">404</h1>
        <p style={{ margin: "16px 0 28px" }}>This page doesn't exist / Esta página no existe.</p>
        <Link to="/" className="btn btn-dark">New Image Hair Salon</Link>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/services/:slug" element={<ServicePage />} />
      <Route path="/book" element={<BookPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
