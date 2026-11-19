import { Outlet } from "react-router-dom";
import AdminHeader from "../Admin/AdminHeader.jsx";
import AdminSidebar from "../Admin/AdminSidebar.jsx";

function AdminLayout() {
    return (
        <div className="min-h-screen bg-page text-ink">
            <AdminHeader />
            <div className="flex">
                <AdminSidebar />
                <main className="min-w-0 flex-1 p-4 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;