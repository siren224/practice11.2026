import { Link } from "react-router-dom";
import { Wrench, Tags, CalendarCheck, Users } from "lucide-react";
import StatCard from "../../Admin/StatCard.jsx";
import { useServices } from "../../../hooks/useServices.js";

function AdminDashboard() {
    const { services } = useServices();

    const total = services.length;
    const categoriesCount = new Set(services.map((s) => s.category)).size;
    const availableCount = services.filter((s) => s.available).length;

    return (
        <div>
            <div className="flex items-end justify-between gap-4">
                <div>
                    <p className="mb-1 text-xs uppercase tracking-widest text-muted">Обзор</p>
                    <h1 className="text-3xl font-semibold">Панель управления</h1>
                </div>
                <Link
                    to="/admin/services/new"
                    className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/85 transition"
                >
                    Добавить услугу
                </Link>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard label="Всего услуг" value={total} icon={Wrench} accent />
                <StatCard label="Категорий" value={categoriesCount} icon={Tags} />
                <StatCard label="Доступно для записи" value={availableCount} icon={CalendarCheck} />
                <StatCard label="Мастеров" value={0} icon={Users} />
            </div>
        </div>
    );
}

export default AdminDashboard;