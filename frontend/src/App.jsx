import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout.jsx";
import Home from "./pages/Home.jsx";
import Stays from "./pages/Stays.jsx";
import Experience from "./pages/Experience.jsx";
import Gallery from "./pages/Gallery.jsx";
import StayDetail from "./pages/StayDetail.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="stays" element={<Stays />} />
        <Route path="experience" element={<Experience />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="stays/:slug" element={<StayDetail />} />
        <Route path="wishlist" element={<Wishlist />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
