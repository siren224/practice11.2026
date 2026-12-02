import StatusBadge from "./StatusBadge.jsx";
import { statuses } from "./bookingStatuses.js";
import { Undo2 } from "lucide-react";
import Card from "../ui/Card.jsx";
import { formatDate, formatPrice } from "../../utils/format.js";

const cell = "px-3 py-3";
function BookingsTable({ bookings, services, onAction, busyId }) {
  return (
    <Card className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-line text-xs uppercase tracking-widest text-muted">
          <tr>
            <th className={`${cell} hidden lg:table-cell font-medium`}>№</th>
            <th className={`${cell} font-medium`}>Клиент</th>
            <th className={`${cell}  md:table-cell font-medium`}>Услуга</th>
            <th className={`${cell} hidden md:table-cell font-medium`}>Дата</th>
            <th
              className={`${cell} hidden md:table-cell text-right font-medium`}
            >
              Сумма
            </th>
            <th className={`${cell} hidden md:table-cell font-medium`}>
              Статус
            </th>
            <th className={`${cell} text-right font-medium`}>Действия</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {bookings.map((b) => {
            const service = services.find((s) => s.id === b.serviceId);
            const st = statuses[b.status];
            const name = service?.name ?? "Услуга удалена";
            const date = formatDate(b.date);
            const price = service ? formatPrice(service.price) : "—";
            return (
              <tr key={b.id} className="hover:bg-surface-2/50 transition">
                <td className={`${cell} hidden lg:table-cell text-muted`}>
                  №{b.id}
                </td>
                <td className={`${cell} font-medium`}>
                  {b.client}
                  <div className="mt-1 space-y-1 font-normal md:hidden">
                    <p className="text-xs text-muted">
                      {name} · {date} · {price}
                    </p>
                    <StatusBadge status={b.status} />
                  </div>
                </td>
                <td className={cell}>{service?.name ?? "Услуга удалена"}</td>
                <td
                  className={`${cell} hidden md:table-cell whitespace-nowrap text-muted`}
                >
                  {date}
                </td>
                <td
                  className={`${cell} hidden md:table-cell whitespace-nowrap text-right font-medium`}
                >
                  {price}
                </td>
                <td className={`${cell} hidden md:table-cell`}>
                  <StatusBadge status={b.status} />
                </td>
                <td className={`${cell} text-right`}>
                  <div className="flex items-center justify-end gap-2">
                    {st?.next && (
                      <button
                        onClick={() => onAction(b, "next")}
                        disabled={busyId === b.id}
                        className="rounded-lg bg-primary px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap hover:bg-primary/85 transition cursor-pointer disabled:opacity-50"
                      >
                        {busyId === b.id ? "..." : st.action}
                      </button>
                    )}
                    {st?.prev && (
                      <button
                        onClick={() => onAction(b, "prev")}
                        disabled={busyId === b.id}
                        title={`Вернуть в «${statuses[st.prev].label}»`}
                        aria-label="Вернуть статус назад"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-line text-muted hover:bg-surface-2 hover:text-ink transition cursor-pointer disabled:opacity-50"
                      >
                        <Undo2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Card>
  );
}

export default BookingsTable;
