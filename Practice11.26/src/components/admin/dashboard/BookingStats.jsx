import { statuses } from "../bookings/bookingStatuses.js";
import Card from "../../ui/Card.jsx";
import { formatPrice } from "../../../utils/format.js";

function BookingStats({ bookings, revenue, expected }) {
  const count = bookings.filter((b) => b.status === key).length;
  const share = bookings.length ? (count / bookings.length) * 100 : 0;

  return (
    <Card title="Статистика записей" className="flex h-full flex-col p-5">
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <p className="text-xs text-muted">Выручка</p>
          <p className="mt-1 text-2xl font-semibold">{formatPrice(revenue)}</p>
        </div>
        <div>
          <p className="text-xs text-muted">Ожидается</p>
          <p className="mt-1 text-2xl font-semibold">{formatPrice(expected)}</p>
        </div>
      </div>

      <ul className="mt-auto space-y-2 text-sm">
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
    </Card>
  );
}

export default BookingStats;
