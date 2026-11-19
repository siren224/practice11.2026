import { NavLink } from "react-router-dom";
import { LayoutDashboard, Wrench, Tags } from "lucide-react";

const links = [
    { id: 1, to: "/admin", label: "Обзор", icon: LayoutDashboard, end: true },
    { id: 2, to: "/admin/services", label: "Услуги", icon: Wrench },
    { id: 3, to: "/admin/categories", label: "Категории", icon: Tags },
]
function AdminSidebar() {
    return (
       <aside className="sticky top-[57px] hidden h-[calc(100vh-57px)] w-60 shrink-0 flex-col border-r border-line p-3 md:flex">
            <nav className="flex flex-col gap-1">
                {links.map((l) => (
                    <NavLink
                        key={l.id}
                        to={l.to}
                        end={l.end}
                        className={({ isActive }) =>
                            `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                                isActive ? "bg-surface-2 text-ink" : "text-muted hover:bg-surface-2 hover:text-ink"
                            }`
                        }
                    >
                        <l.icon className="h-4 w-4" />
                        {l.label}
                    </NavLink>
                ))}
            </nav>

            <p className="mt-auto text-xs text-muted">Учебный проект · CRUD услуг и категорий</p>
        </aside>
    );
}

export default AdminSidebar;