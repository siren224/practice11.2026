import StatusBage from "./StatusBage";

const cell = "px-5 py-5";
function BookingsTable({ bookings, services }) {
  const sorted = [...bookings].sort((a, b) => b.date.localeCompare(a.date));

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
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {sorted.map((b) => {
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
                  <StatusBage status={b.status} />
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
