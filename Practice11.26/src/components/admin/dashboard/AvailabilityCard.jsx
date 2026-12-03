import Card from "../../ui/Card.jsx";

function AvailabilityCard({ available, busy }) {
  const total = available + busy;
  const percent = total ? Math.round((available / total) * 100) : 0;

  return (
    <Card title="Доступность записи">
      <div className="mt-4 flex items-center gap-5">
        <div
          role="img"
          aria-label={`Доступно ${percent}%`}
          className="relative h-28 w-28 shrink-0 rounded-full"
          style={{
            background: `conic-gradient(var(--primary) ${percent}%, var(--surface-2) 0)`,
          }}
        >
          <div className="absolute inset-3 flex items-center justify-center rounded-full bg-surface text-xl font-semibold">
            {percent}%
          </div>
        </div>
        <ul className="space-y-2 text-sm">
          <li className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-primary" />
            Есть места: <b>{available}</b>
          </li>
          <li className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full border border-line bg-surface-2" />
            Нет мест: <b>{busy}</b>
          </li>
        </ul>
      </div>
    </Card>
  );
}

export default AvailabilityCard;
