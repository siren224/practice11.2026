
import { useState } from "react";
import FilterPanel from "../Catalog/FilterPanel.jsx";
import ProductGrid from "../Catalog/ProductGrid.jsx";
import { useProducts } from "../../hooks/useProducts.js";

const defaultFilters = { category: "all", min: "", max: "", inStock: false, search: "", sort: "default" };
const sorts = [
    { value: "default", label: "Обычные"},
    { value: "new", label: "Новые" },
    { value: "cheap", label: "Дешевые" },
    { value: "expensive", label: "Дороже" },
];

function CatalogPage() {
    const [filters, setFilters] = useState(defaultFilters);
    const { products, loading, error, reload } = useProducts();

    const update = (key, value) => setFilters({ ...filters, [key]: value});
    const reset = () => setFilters(defaultFilters);

    if (loading) return <p className="mx-auto max-w-6xl px-4 py-10">Загрузка товаров...</p>;
    if (error) return <p className="mx-auto max-w-6xl px-4 py-10 text-red-600" role="alert">{error}</p>;

    const categories = [...new Set(products.map((p) => p.category))];
    const source = filters.sort === "new" ? [...products].reverse() : products;

    const visible = source 
        .filter((p) => filters.category === "all" || p.category === filters.category)
        .filter((p) => filters.min === "" || p.price >= Number(filters.min))
        .filter((p) => filters.max === "" || p.price <= Number(filters.max))
        .filter((p) => !filters.inStock || p.inStock)
        .filter((p) => p.name.toLowerCase().includes(filters.search.toLowerCase()))
        .sort((a, b) => {
            if (filters.sort === "cheap") return a.price - b.price;
            if (filters.sort === "expensive") return b.price - a.price;
            return 0;
        });

    {!loading && !error && <p className="mb-4 text-sm text-gray-500">Найдено: <b>{visible.length}</b></p>}

    {loading && <ProductsLoader />}
    {error && <ErrorMessage message={error} onRetry={reload} />}
    {!loading && !error && <ProductGrid products={visible} />}
        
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
                    className="w-full rounded-full bg-stone-100 px-5 py-2.5 text-sm outline-none sm:max-w-xs"
                />
                <div className="flex flex-wrap gap-1 rounded-3xl bg-stone-100 p-1">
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