import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from '../Components/Navbar';
import Hero from './Hero';
import About from './About';
import BusDetails from './BusDetails';
import Gallery from './Gallery';
import RoutePage from './Route';
import Faq from './Faq';
import Testimonials from './Testimonials';
import Footer from './Footer';
import Bus from './Bus';
import BusRoute from './BusRoute';
import AdminPanel from './AdminPanel';
import UserBooking from './UserBooking';
import UserDashboard from './UserDashboard';
import AdminLogin from './AdminLogin';

// ---------------- Layout ----------------
function Layout({ children }) {
  const location = useLocation();

  // Hide Navbar & Footer on admin routes (except login page)
  const hideNavbar = location.pathname.startsWith('/admin');

  return (
    <>
      {!hideNavbar && <Navbar />}
      {children}
      {!hideNavbar && <Footer />}
    </>
  );
}

// ---------------- Protected Route ----------------
function ProtectedRoute({ children }) {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/auth/check`, {
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          setAuthenticated(data.authenticated);
        } else {
          setAuthenticated(false);
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        setAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  if (loading) {
    return <div className="text-center mt-20 text-lg font-medium">Checking authentication...</div>;
  }

  return authenticated ? children : <Navigate to="/admin/login" replace />;
}

// ---------------- App ----------------
function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* ---------------- Public Routes ---------------- */}
          <Route
            path="/"
            element={
              <>
                <Hero />
                <About />
                <BusDetails />
                <Gallery />
                <RoutePage />
                <Testimonials />
                <Faq />
              </>
            }
          />
          <Route path="/bus" element={<Bus />} />
          <Route path="/user" element={<UserDashboard />} />
          <Route path="/user/book/:busId" element={<UserBooking />} />

          {/* ---------------- Admin Routes ---------------- */}
          <Route path="/admin/login" element={<AdminLogin />} />

          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <AdminPanel />
              </ProtectedRoute>
            }
          />

          {/* Redirect unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
