import { Outlet } from "react-router-dom";
import { useState } from "react";
import AdminHeader from "../Admin/AdminHeader.jsx";
import AdminSidebar from "../Admin/AdminSidebar.jsx";

function AdminLayout() {
    const [open, setOpen] = useState(false);

    return (
        <div className="min-h-screen bg-page text-ink">
            <AdminHeader onMenu={() => setOpen(true)} />
            <div className="flex">
                <AdminSidebar open={open} onClose={() => setOpen(false)}/>
                <main className="min-w-0 flex-1 p-4 md:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;