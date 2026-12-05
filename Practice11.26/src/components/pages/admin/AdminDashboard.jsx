import { Link } from "react-router-dom";
import { Wallet, Hourglass, ClipboardList, Wrench } from "lucide-react";
import StatCard from "../../admin/dashboard/StatCard.jsx";
import StatusRing from "../../admin/dashboard/StatusRing.jsx";
import BarChart from "../../admin/dashboard/BarChart.jsx";
import RecentBookings from "../../admin/dashboard/RecentBookings.jsx";
import CatalogCard from "../../admin/dashboard/CatalogCard.jsx";
import { useServices } from "../../../hooks/useServices.js";
import { useCategories } from "../../../hooks/useCategories.js";
import { useBookings } from "../../../hooks/useBookings.js";
import PageHeader from "../../ui/PageHeader.jsx";
import ErrorMessage from "../../ui/ErrorMessage.jsx";
import { buttonClass } from "../../ui/Button.jsx";
import { formatPrice } from "../../../utils/format.js";

function AdminDashboard() {
  const {
    services,
    loading: sLoading,
    error: sError,
    reload: reloadServices,
  } = useServices();
  const {
    categories,
    loading: cLoading,
    error: cError,
    reload: reloadCategories,
  } = useCategories();
  const {
    bookings,
    loading: bLoading,
    error: bError,
    reload: reloadBookings,
  } = useBookings();

  const loading = sLoading || cLoading || bLoading;
  const error = sError || cError || bError;
  const ready = !loading && !error;
  const show = (value) => (ready ? value : "-");
  const retry = () => {
    reloadServices();
    reloadCategories();
    reloadBookings();
  };

  const priceOf = (b) => services.find((s) => s.id === b.serviceId)?.price ?? 0;
  const sum = (list) => list.reduce((total, b) => total + priceOf(b), 0);

  const done = bookings.filter((b) => b.status === "done");
  const active = bookings.filter((b) => b.status !== "done");
  const newCount = bookings.filter((b) => b.status === "new").length;
  const revenue = sum(done);
  const expected = sum(active);
  const availableCount = services.filter((s) => s.available).length;

  const chartData = categories
    .map((c) => ({
      label: c.name,
      value: services.filter((s) => s.category === c.name).length,
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <div>
      <PageHeader eyebrow="Обзор" title="Панель управления">
        <Link to="/admin/services/new" className={buttonClass()}>
          Добавить услугу
        </Link>
      </PageHeader>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          accent
          icon={Wallet}
          label="Выручка"
          value={show(formatPrice(revenue))}
          hint={ready ? `Выполнено записей: ${done.length}` : ""}
        />
        <StatCard
          icon={Hourglass}
          label="Ожидается"
          value={show(formatPrice(expected))}
          hint={ready ? `Записей в работе: ${active.length}` : ""}
        />
        <StatCard
          icon={ClipboardList}
          label="Всего записей"
          value={show(bookings.length)}
          hint={ready ? `Ждут подтверждения: ${newCount}` : ""}
        />
        <StatCard
          icon={Wrench}
          label="Всего услуг"
          value={show(services.length)}
          hint={ready ? `Доступно для записи: ${availableCount}` : ""}
        />
      </div>

      {error && (
        <div className="mt-6">
          <ErrorMessage
            title="Не удалось загрузить данные"
            message={error}
            onRetry={retry}
          />
        </div>
      )}

      {ready && (
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-6">
          <div className="lg:col-span-4">
            <BarChart title="Услуги по категориям" data={chartData} />
          </div>
          <div className="lg:col-span-2">
            <StatusRing bookings={bookings} />
          </div>

          <div className="lg:col-span-4">
            <RecentBookings bookings={bookings} services={services} />
          </div>
          <div className="lg:col-span-2">
            <CatalogCard services={services} />
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;
