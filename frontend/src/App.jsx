import { Navigate, Route, Routes } from "react-router-dom";
import AdminLayout from "./components/admin/AdminLayout.jsx";
import RequireAdmin from "./components/admin/RequireAdmin.jsx";
import Layout from "./components/layout/Layout.jsx";
import { AdminDataProvider } from "./context/AdminDataContext.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Experience from "./pages/Experience.jsx";
import Gallery from "./pages/Gallery.jsx";
import Home from "./pages/Home.jsx";
import Location from "./pages/Location.jsx";
import NotFound from "./pages/NotFound.jsx";
import StayDetail from "./pages/StayDetail.jsx";
import Stays from "./pages/Stays.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import AdminBookings from "./pages/admin/AdminBookings.jsx";
import AdminGuests from "./pages/admin/AdminGuests.jsx";
import AdminLogin from "./pages/admin/AdminLogin.jsx";
import AdminMessages from "./pages/admin/AdminMessages.jsx";
import AdminOverview from "./pages/admin/AdminOverview.jsx";
import AdminSettings from "./pages/admin/AdminSettings.jsx";
import AdminStays from "./pages/admin/AdminStays.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="location" element={<Location />} />
        <Route path="stays" element={<Stays />} />
        <Route path="experience" element={<Experience />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="stays/:slug" element={<StayDetail />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin"
        element={
          <RequireAdmin>
            <AdminDataProvider>
              <AdminLayout />
            </AdminDataProvider>
          </RequireAdmin>
        }
      >
        <Route index element={<AdminOverview />} />
        <Route path="bookings" element={<AdminBookings />} />
        <Route path="stays" element={<AdminStays />} />
        <Route path="guests" element={<AdminGuests />} />
        <Route path="messages" element={<AdminMessages />} />
        <Route path="settings" element={<AdminSettings />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  );
}
