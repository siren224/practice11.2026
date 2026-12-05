import Card from "../../ui/Card.jsx";
import { formatPrice } from "../../../utils/format.js";

function CatalogCard({ services }) {
  const total = services.length;
  const available = services.filter((s) => s.available).length;
  const percent = total ? Math.round((available / total) * 100) : 0;
  const prices = services.map((s) => s.price);
  const avg = total ? Math.round(prices.reduce((a, b) => a + b, 0) / total) : 0;
  const avgTime = total
    ? Math.round(services.reduce((s, x) => s + x.duration, 0) / total)
    : 0;

  const rows = [
    ["Средняя цена", formatPrice(avg)],
    ["Самая дорогая", total ? formatPrice(Math.max(...prices)) : "—"],
    ["Самая дешёвая", total ? formatPrice(Math.min(...prices)) : "—"],
    ["Средняя длительность", `${avgTime} мин`],
  ];

  return (
    <Card title="Каталог услуг" className="flex h-full flex-col p-5">
      <div className="mt-4">
        <div className="flex items-end justify-between text-sm">
          <span className="text-muted">Доступны для записи</span>
          <span className="font-semibold">
            {available} из {total}
          </span>
        </div>
        <div className="mt-2 h-2.5 rounded-full bg-surface-2">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
      <dl className="mt-5 divide-y divide-line text-sm">
        {rows.map(([label, value]) => (
          <div key={label} className="flex items-center justify-between py-2.5">
            <dt className="text-muted">{label}</dt>
            <dd className="font-medium">{value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}

export default CatalogCard;
