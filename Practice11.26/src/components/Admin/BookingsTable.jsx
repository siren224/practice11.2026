import StatusBadge from "./StatusBadge";
import { statuses } from "./bookingStatuses";

const cell = "px-3 py-3";
function BookingsTable({ bookings, services, onAction, busyId }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-line text-xs uppercase tracking-widest text-muted">
          <tr>
            <th className={`${cell} font-medium`}>№</th>
            <th className={`${cell} font-medium`}>Клиент</th>
            <th className={`${cell} font-medium`}>Услуга</th>
            <th className={`${cell} font-medium`}>Дата</th>
            <th className={`${cell} text-right font-medium`}>Сумма</th>
            <th className={`${cell} font-medium`}>Статус</th>
            <th className={`${cell} text-right font-medium`}>Действия</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {bookings.map((b) => {
            const service = services.find((s) => s.id === b.serviceId);
            return (
              <tr key={b.id} className="hover:bg-surface-2/50 transition">
                <td className={`${cell} text-muted`}>№{b.id}</td>
                <td className={`${cell} font-medium`}>{b.client}</td>
                <td className={cell}>{service?.name ?? "Услуга удалена"}</td>
                <td className={`${cell} whitespace-nowrap text-muted`}>
                  {new Date(b.date).toLocaleDateString("ru-RU")}
                </td>
                <td
                  className={`${cell} whitespace-nowrap text-right font-medium`}
                >
                  {service ? `${service.price} $` : "—"}
                </td>
                <td className={cell}>
                  <StatusBadge status={b.status} />
                </td>
                <td className={`${cell} text-right`}>
                  {statuses[b.status]?.next ? (
                    <button
                      onClick={() => onAction(b)}
                      disabled={busyId === b.id}
                      className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap hover:bg-primary/85 transition cursor-pointer disabled:opacity-50"
                    >
                      {busyId === b.Id ? "..." : statuses[b.status].action}
                    </button>
                  ) : (
                    <span className="text-xs text-muted">-</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default BookingsTable;
