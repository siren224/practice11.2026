function BarChart({ title, data }) {
  const max = Math.max(1, ...data.map((d) => d.value));

  return (
    <div className="rounded-2xl border border-line bg-surface p-5">
      <h2 className="font-semibold">{title}</h2>
      <ul className="mt-4 space-y-3">
        {data.map((d) => (
          <li
            key={d.label}
            className="grid grid-cols-[110px_1fr_24px] items-center gap-3 text-sm sm:grid-cols-[150px_1fr_24px]"
          >
            <span className="truncate text-muted">{d.label}</span>
            <div className="h-3 rounded-full bg-surface-2">
              <div
                className="h-3 rounded-full bg-primary transition-all duration-500"
                style={{ width: `${(d.value / max) * 100}%` }}
              />
            </div>
            <span className="text-right font-medium">{d.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BarChart;
