import { Link } from "react-router-dom";
import { Wrench, Tags, CalendarCheck, Users } from "lucide-react";
import StatCard from "../../admin/dashboard/StatCard.jsx";
import BarChart from "../../admin/dashboard/BarChart.jsx";
import RecentBookings from "../../admin/dashboard/RecentBookings.jsx";
import BookingStats from "../../admin/dashboard/BookingStats.jsx";
import AvailabilityCard from "../../admin/dashboard/AvailabilityCard.jsx";
import { useServices } from "../../../hooks/useServices.js";
import { useCategories } from "../../../hooks/useCategories.js";
import { useBookings } from "../../../hooks/useBookings.js";
import PageHeader from "../../ui/PageHeader.jsx";
import { buttonClass } from "../../ui/Button.jsx";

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
      <PageHeader eyebrow="Обзор" title="Панель управления">
        <Link
          to="/admin/services/new"
          className={buttonClass()}
        >
          Добавить услугу
        </Link>
      </PageHeader>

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
        <StatCard
          label="Нет свободных мест"
          value={show(busyCount)}
          icon={Users}
        />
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
