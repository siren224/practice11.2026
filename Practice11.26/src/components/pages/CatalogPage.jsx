
import FilterPanel from "../Catalog/FilterPanel.jsx";
import ProductGrid from "../Catalog/ProductGrid.jsx";
import { products } from "../../data/products";

function CatalogPage () {
    return (
        <section className="mx-auto max-w-6xl px-4 py-10">
    <h1 className="text-3xl font-bold">Каталог</h1>

    <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
        <FilterPanel filters={filters} categories={categories} onChange={update} onReset={reset} />

        <div>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <input
                    type="search"
                    placeholder="Поиск по названию"
                    value={filters.search}
                    onChange={(e) => update("search", e.target.value)}
                    className="w-full rounded-full bg-stone-100 px-5 py-2.5 text-sm outline-none sm:max-w-xs"
                />
                <div className="flex gap-1 rounded-full bg-stone-100 p-1">
                    {sorts.map((s) => (
                        <button
                            key={s.value}
                            onClick={() => update("sort", s.value)}
                            className={`rounded-full px-4 py-1.5 text-sm cursor-pointer transition ${
                                filters.sort === s.value ? "bg-white shadow-sm" : "text-gray-500"
                            }`}
                        >
                            {s.label}
                        </button>
                    ))}
                </div>
            </div>

            <p className="mb-4 text-sm text-gray-500">Найдено: <b>{visible.length}</b></p>
            <ProductGrid products={visible} />
        </div>
    </div>
</section>
    );
}

export default CatalogPage;