import ErrorMessage from "../../common/ErrorMessage.jsx";
import BookingsTable from "../../Admin/BookingsTable.jsx";
import BookingFilters from "../../Admin/BookingFilters.jsx";
import { useBookings } from "../../../hooks/useBookings.js";
import { useServices } from "../../../hooks/useServices.js";
import { useBookingFilters } from "../../../hooks/useBookingFilters.js";
import { useState } from "react";
import { statuses } from "../../Admin/bookingStatuses.js";

function AdminBookings() {
  const {
    bookings,
    loading: bLoading,
    error: bError,
    reload: reloadBookings,
    changeStatus,
  } = useBookings();
  const {
    services,
    loading: sLoading,
    error: sError,
    reload: reloadServices,
  } = useServices();

  const { filters, update, reset, visible } = useBookingFilters(
    bookings,
    services,
  );

  const [busyId, setBusyId] = useState(null);
  const [actionError, setActionError] = useState("");

  const loading = bLoading || sLoading;
  const error = bError || sError;
  const retry = () => {
    reloadBookings();
    reloadServices();
  };

  async function handleAction(booking, direction) {
    const target = statuses[booking.status]?.[direction];
    if (!target) {
      setActionError("Невозможно изменить статус записи.");
      return;
    }
    setBusyId(booking.id);
    setActionError("");
    try {
      await changeStatus(booking.id, target);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div>
      <p className="mb-1 text-xs uppercase tracking-widest text-muted">
        Заказы
      </p>
      <h1 className="text-3xl font-semibold">Записи</h1>
      <div className="mt-6">
        {loading && <p className="text-muted">Загрузка...</p>}
        {error && (
          <ErrorMessage
            title="Не удалось загрузить записи"
            message={error}
            onRetry={retry}
          />
        )}
        {!loading && !error && bookings.length === 0 && (
          <p className="py-10 text-center text-muted">Записей пока нет</p>
        )}
        {!loading && !error && bookings.length > 0 && (
          <>
            <BookingFilters filters={filters} onChange={update} />
            <p className="my-3 text-sm text-muted">
              Найдено: <b>{visible.length}</b> из {bookings.length}
            </p>
            {actionError && (
              <p className="mb-3 text-sm text-red-500">{actionError}</p>
            )}
            {visible.length > 0 ? (
              <BookingsTable
                bookings={visible}
                services={services}
                onAction={handleAction}
                busyId={busyId}
              />
            ) : (
              <p className="py-10 text-center text-muted">
                Ничего не найдено.{" "}
                <button
                  onClick={reset}
                  className="cursor-pointer underline hover:text-ink"
                >
                  Сбросить фильтры
                </button>
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default AdminBookings;
