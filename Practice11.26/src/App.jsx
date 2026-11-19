import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout.jsx";
import HomePage from "./components/pages/HomePage.jsx";
import CatalogPage from "./components/pages/CatalogPage.jsx";
import ServicePage from "./components/pages/ServicePage.jsx";
import LoginPage from "./components/pages/LoginPage.jsx";
import BookingPage from "./components/pages/BookingPage.jsx";
import NotFoundPage from "./components/pages/NotFoundPage.jsx";
import AdminLayout from "./components/Layout/AdminLayout.jsx";
import AdminCategories from "./components/pages/admin/AdminCategories.jsx";
import AdminDashboard from "./components/pages/admin/AdminDashboard.jsx";
import AdminServiceForm from "./components/pages/admin/AdminServiceForm.jsx";
import AdminServices from "./components/pages/admin/AdminServices.jsx";
import AdminBookings from "./components/pages/admin/AdminBookings.jsx";

function App() {
    return (
        <Routes>
        <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/catalog" element={<CatalogPage />} />
            <Route path="/service/:id" element={<ServicePage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/login" element={<LoginPage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="services" element={<AdminServices />} />
            <Route path="services/new" element={<AdminServiceForm />} />
            <Route path="services/:id/edit" element={<AdminServiceForm />} />
            <Route path="categories" element={<AdminCategories />} />
            <Route path="bookings" element={<AdminBookings />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}

export default App;