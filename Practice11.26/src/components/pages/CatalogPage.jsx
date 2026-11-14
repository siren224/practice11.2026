import ProductsLoader from "../common/ProductsLoader.jsx";
import ErrorMessage from "../common/ErrorMessage.jsx";
import { useEffect, useState } from "react";
import FilterPanel from "../Catalog/FilterPanel.jsx";
import ProductGrid from "../Catalog/ProductGrid.jsx";
import { useProducts } from "../../hooks/useProducts.js";
import { Search, X } from "lucide-react";

const defaultFilters = { category: "all", min: "", max: "", inStock: false, search: "", sort: "default" };
const sorts = [
    { value: "default", label: "Обычные"},
    { value: "new", label: "Новые" },
    { value: "cheap", label: "Дешевые" },
    { value: "expensive", label: "Дороже" },
];

function CatalogPage() {
    const [filters, setFilters] = useState(() => {
        const saved = localStorage.getItem("catalogFilters");
        return saved ? JSON.parse(saved) : defaultFilters;
    });

    useEffect(() => {
        localStorage.setItem("catalogFilters", JSON.stringify(filters));
    }, [filters]);

    const { products, loading, error, reload } = useProducts();

    const update = (key, value) => setFilters({ ...filters, [key]: value});
    const reset = () => setFilters(defaultFilters);

    const categories = [...new Set(products.map((p) => p.category))];
    const source = filters.sort === "new" ? [...products].reverse() : products;

    const query = filters.search.trim().toLowerCase();
    
    const visible = source 
        .filter((p) => filters.category === "all" || p.category === filters.category)
        .filter((p) => filters.min === "" || p.price >= Number(filters.min))
        .filter((p) => filters.max === "" || p.price <= Number(filters.max))
        .filter((p) => !filters.inStock || p.inStock)
        .filter((p) => p.name.toLowerCase().includes(filters.search.toLowerCase()))
        .filter((p) => p.name.toLowerCase().includes(query))
        .sort((a, b) => {
            if (filters.sort === "cheap") return a.price - b.price;
            if (filters.sort === "expensive") return b.price - a.price;
            return 0;
        });

    return (
        <section className="mx-auto max-w-6xl px-4 py-10">
            <h1 className="text-3xl font-bold">Каталог</h1>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
                <FilterPanel filters={filters} categories={categories} onChange={update} onReset={reset} />

                <div>
                    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative w-full sm:max-w-xs">
                            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Поиск по названию"
                                value={filters.search}
                                onChange={(e) => update("search", e.target.value)}
                                className="w-full rounded-full bg-stone-100 py-2.5 pl-10 pr-10 text-sm outline-none"
                            />
                            {filters.search && (
                                <button
                                    onClick={() => update("search", "")}
                                    aria-label="Очистить поиск"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-black"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>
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

                    {!loading && !error && (
                        <p className="mb-4 text-sm text-gray-500">Найдено: <b>{visible.length}</b></p>
                    )}
                    
                    {loading && <ProductsLoader />}
                    {error && <ErrorMessage message={error} onRetry={reload} />}
                    {!loading && !error && visible.length === 0 && (
                        <p className="py-16 text-center text-gray-500">
                            Ничего не найдено{filters.search && <> по запросу «{filters.search}»</>}.{" "}
                            <button onClick={reset} className="cursor-pointer underline hover:text-black">
                                Сбросить фильтры
                            </button>
                        </p>
                    )}
                    {!loading && !error && visible.length > 0 && <ProductGrid products={visible} />}
                </div>
            </div>
        </section>
    );
}

export default CatalogPage;