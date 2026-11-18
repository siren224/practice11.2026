import ServicesLoader from "../common/ServicesLoader.jsx";
import ErrorMessage from "../common/ErrorMessage.jsx";
import FilterPanel from "../Catalog/FilterPanel.jsx";
import ServiceGrid from "../Catalog/ServiceGrid.jsx";
import { useState } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { useServices } from "../../hooks/useServices.js";
import { useCatalogFilters } from "../../hooks/useCatalogFilters.js";

function CatalogPage() {
    const { services, loading, error, reload } = useServices();
    const { filters, update, reset, categories, sorts, visible } = useCatalogFilters(services);
    const [showFilters, setShowFilters] = useState(false);

    return (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
            <h1 className="text-3xl font-bold">Каталог</h1>

            <button
                onClick={() => setShowFilters(!showFilters)}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm cursor-pointer hover:bg-surface-2 transition lg:hidden"
            >
                <SlidersHorizontal className="h-4 w-4" />
                {showFilters ? "Скрыть фильтры" : "Фильтры"}
            </button>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
                <div className={`${showFilters ? "block" : "hidden"} lg:block`}>
                    <FilterPanel filters={filters} categories={categories} onChange={update} onReset={reset} />
                </div>
                <div>
                    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="relative w-full sm:max-w-xs">
                            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                            <input
                                type="text"
                                placeholder="Поиск по названию"
                                value={filters.search}
                                onChange={(e) => update("search", e.target.value)}
                                className="w-full rounded-full bg-surface-2 py-2.5 pl-10 pr-10 text-sm outline-none"
                            />
                            {filters.search && (
                                <button
                                    onClick={() => update("search", "")}
                                    aria-label="Очистить поиск"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted hover:text-ink"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                        <div className="grid grid-cols-2 gap-1 rounded-3xl bg-surface-2 p-1 sm:flex sm:shrink-0">
                            {sorts.map((s) => (
                                <button
                                    key={s.value}
                                    onClick={() => update("sort", s.value)}
                                    className={`rounded-full px-4 sm:px-6 py-1.5 text-sm cursor-pointer transition ${
                                        filters.sort === s.value ? "bg-surface shadow-sm" : "text-muted"
                                    }`}
                                >
                                    {s.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {!loading && !error && (
                        <p className="mb-4 text-sm text-muted">Найдено: <b>{visible.length}</b></p>
                    )}
                    
                    {loading && <ServicesLoader />}
                    {error && <ErrorMessage message={error} onRetry={reload} />}
                    {!loading && !error && visible.length === 0 && (
                        <p className="py-16 text-center text-muted">
                            Ничего не найдено{filters.search && <> по запросу «{filters.search}»</>}.{" "}
                            <button onClick={reset} className="cursor-pointer underline hover:text-ink">
                                Сбросить фильтры
                            </button>
                        </p>
                    )}
                    {!loading && !error && visible.length > 0 && <ServiceGrid services={visible} />}
                </div>
            </div>
        </section>
    );
}

export default CatalogPage;