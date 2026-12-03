import BookingsTable from "../../admin/bookings/BookingsTable.jsx";
import BookingFilters from "../../admin/bookings/BookingFilters.jsx";
import { useBookings } from "../../../hooks/useBookings.js";
import { useServices } from "../../../hooks/useServices.js";
import { useBookingFilters } from "../../../hooks/useBookingFilters.js";
import { useState } from "react";
import { statuses } from "../../admin/bookings/bookingStatuses.js";
import PageHeader from "../../ui/PageHeader.jsx";
import DataState from "../../ui/DataState.jsx";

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
      <PageHeader eyebrow="Заказы" title="Записи" />
      <div className="mt-6">
        <DataState
          loading={loading}
          error={error}
          empty={bookings.length === 0}
          emptyText="Записей пока нет"
          errorTitle="Не удалось загрузить записи"
          onRetry={retry}
        >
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
        </DataState>
      </div>
    </div>
  );
}

export default AdminBookings;
