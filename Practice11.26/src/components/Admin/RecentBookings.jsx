import { statuses } from "./bookingStatuses";

function RecentBookings({ bookings, services }) {
  const recent = [...bookings]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5);

  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <h2 className="font-semibold">Последние записи</h2>
      {recent.length === 0 ? (
        <p className="mt-4 text-sm text-muted">Записей пока нет</p>
      ) : (
        <ul className="mt-2 divide-y divide-line">
          {recent.map((b) => {
            const service = services.find((s) => s.id === b.serviceId);
            const st = statuses[b.status];
            const date = new Date(b.date).toLocaleDateString("ru-RU", {
              day: "numeric",
              month: "short",
            });
            return (
              <li
                key={b.id}
                className="flex items-center justify-between gap-3 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{b.client}</p>
                  <p className="truncate text-xs text-muted">
                    {service?.name ?? "Услуга удалена"} · {date}
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="font-medium">
                    {service ? `${service.price} $` : "—"}
                  </p>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs ${st.cls}`}
                  >
                    {st.label}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default RecentBookings;
