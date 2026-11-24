import { Link } from "react-router-dom";
import { Wrench, Tags, CalendarCheck, Users } from "lucide-react";
import StatCard from "../../Admin/StatCard.jsx";
import BarChart from "../../Admin/BarChart.jsx";
import RecentBookings from "../../Admin/RecentBookings.jsx";
import BookingStats from "../../Admin/BookingStats.jsx";
import AvailabilityCard from "../../Admin/AvailabilityCard.jsx";
import { useServices } from "../../../hooks/useServices.js";
import { useCategories } from "../../../hooks/useCategories.js";
import { useBookings } from "../../../hooks/useBookings.js";

function AdminDashboard() {
  const { services, loading: sLoading, error: sError } = useServices();
  const { categories, loading: cLoading } = useCategories();
  const { bookings, loading: bLoading, error: bError } = useBookings();

  const loading = sLoading || cLoading || bLoading;
  const error = sError || bError;
  const show = (value) => (loading || error ? "-" : value);

  const chartData = categories
    .map((c) => ({
      label: c.name,
      value: services.filter((s) => s.category === c.name).length,
    }))
    .sort((a, b) => b.value - a.value);

  const total = services.length;
  const categoriesCount = new Set(services.map((s) => s.category)).size;
  const availableCount = services.filter((s) => s.available).length;
  const busyCount = total - availableCount;
  const avgPrice = total
    ? Math.round(services.reduce((sum, s) => sum + s.price, 0) / total)
    : 0;
  const priceOf = (b) => services.find((s) => s.id === b.serviceId)?.price ?? 0;
  const sum = (list) => list.reduce((total, b) => total + priceOf(b), 0);

  const revenue = sum(bookings.filter((b) => b.status === "done"));
  const expected = sum(bookings.filter((b) => b.status !== "done"));

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-xs uppercase tracking-widest text-muted">
            Обзор
          </p>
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
        <StatCard
          label="Всего услуг"
          value={show(total)}
          icon={Wrench}
          accent
        />
        <StatCard
          label="Категорий"
          value={show(categories.length)}
          icon={Tags}
        />
        <StatCard
          label="Доступно для записи"
          value={show(availableCount)}
          hint={`из ${show(total)}`}
          icon={CalendarCheck}
        />
        <StatCard label="Мастеров" value={show(busyCount)} icon={Users} />
      </div>
      {!loading && !error && (
        <>
          <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
            <BarChart title="Услуги по категориям" data={chartData} />
            <AvailabilityCard available={availableCount} busy={busyCount} />
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
            <RecentBookings bookings={bookings} services={services} />
            <BookingStats
              bookings={bookings}
              revenue={revenue}
              expected={expected}
            />
          </div>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
