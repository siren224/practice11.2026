import { statuses } from "./bookingStatuses.js";

function BookingStats({ bookings, revenue, expected }) {
  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <h2 className="font-semibold">Статистика записей</h2>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-muted">Выручка</p>
          <p className="mt-1 text-2xl font-semibold">
            {revenue.toLocaleString("ru-RU")} $
          </p>
        </div>
        <div>
          <p className="text-xs text-muted">Ожидается</p>
          <p className="mt-1 text-2xl font-semibold">
            {expected.toLocaleString("ru-RU")} $
          </p>
        </div>
      </div>

      <ul className="mt-5 space-y-2 text-sm">
        {Object.entries(statuses).map(([key, st]) => (
          <li key={key} className="flex items-center justify-between">
            <span className={`rounded-full px-2 py-0.5 text-xs ${st.cls}`}>
              {st.label}
            </span>
            <span className="font-medium">
              {bookings.filter((b) => b.status === key).length}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookingStats;
