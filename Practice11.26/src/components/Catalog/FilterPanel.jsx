const title = "mb-3 text-xs uppercase tracking-widest text-gray-500";

function FilterPanel({ filters, categories, onChange, onReset }) {
    return (
        <aside className="h-fit rounded-3xl bg-stone-100 p-6 lg:sticky lg:top-24">
            <h2 className="mb-5 text-lg font-semibold">Фильтры</h2>

            <h3 className={title}>Категория</h3>
            <div className="mb-6 flex flex-wrap gap-2">
                {["all", ...categories].map((c) => (
                    <button
                        key={c}
                        onClick={() => onChange("category", c)}
                        className={`rounded-full px-3 py-1.5 text-sm cursor-pointer transition ${
                            filters.category === c ? "bg-brand text-white" : "bg-white hover:bg-gray-50"
                        }`}
                    >
                        {c === "all" ? "Все" : c}
                    </button>
                ))}
            </div>

            <h3 className={title}>Цена, ₽</h3>
            <div className="mb-6 flex items-center gap-2">
                <input
                    type="number" min="0" placeholder="от"
                    value={filters.min}
                    onChange={(e) => onChange("min", e.target.value)}
                    className="w-full rounded-xl bg-white px-3 py-2 text-sm outline-none"
                />
                <span className="text-gray-400">—</span>
                <input
                    type="number" min="0" placeholder="до"
                    value={filters.max}
                    onChange={(e) => onChange("max", e.target.value)}
                    className="w-full rounded-xl bg-white px-3 py-2 text-sm outline-none"
                />
            </div>

            <label className="mb-6 flex cursor-pointer items-center justify-between rounded-xl border border-transparent bg-white px-4 py-3 text-sm has-[:checked]:border-brand">
                Только в наличии
                <input
                    type="checkbox"
                    checked={filters.inStock}
                    onChange={(e) => onChange("inStock", e.target.checked)}
                    className="h-4 w-4 accent-emerald-900"
                />
            </label>

            <button
                onClick={onReset}
                className="cursor-pointer text-sm text-gray-500 underline underline-offset-4 hover:text-black"
            >
                Сбросить всё
            </button>
        </aside>
    );
}

export default FilterPanel;