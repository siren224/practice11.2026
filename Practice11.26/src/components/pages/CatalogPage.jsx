import ServicesLoader from "../common/ServicesLoader.jsx";
import ErrorMessage from "../common/ErrorMessage.jsx";
import FilterPanel from "../Catalog/FilterPanel.jsx";
import ServiceGrid from "../Catalog/ServiceGrid.jsx";
import { useServices } from "../../hooks/useServices.js";
import { useCatalogFilters } from "../../hooks/useCatalogFilters.js";
import { Search, X } from "lucide-react";

function CatalogPage() {
    const { services, loading, error, reload } = useServices();
    const { filters, update, reset, categories, sorts, visible } = useCatalogFilters(services);

    return (
        <section className="mx-auto max-w-6xl px-4 py-10">
            <h1 className="text-3xl font-bold">Каталог</h1>

            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
                <FilterPanel filters={filters} categories={categories} onChange={update} onReset={reset} />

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
                                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-muted hover:text-black"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            )}
                        </div>
                        <div className="flex flex-wrap gap-1 rounded-3xl bg-surface-2 p-1">
                            {sorts.map((s) => (
                                <button
                                    key={s.value}
                                    onClick={() => update("sort", s.value)}
                                    className={`rounded-full px-4 py-1.5 text-sm cursor-pointer transition ${
                                        filters.sort === s.value ? "bg-surface shadow-sm" : "text-gray-500"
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
                    
                    {loading && <ServicesLoader />}
                    {error && <ErrorMessage message={error} onRetry={reload} />}
                    {!loading && !error && visible.length === 0 && (
                        <p className="py-16 text-center text-gray-500">
                            Ничего не найдено{filters.search && <> по запросу «{filters.search}»</>}.{" "}
                            <button onClick={reset} className="cursor-pointer underline hover:text-black">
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