import RowActions from "./RowActions";

function CategoriesTable({ categories, services, onEdit, onDelete }) {
    const countOf = (name) => services.filter((s) => s.category === name).length;

    return (
        <div className="overflow-x-auto rounded-2xl border border-line bg-surface">
            <table className="w-full text-left text-sm">
                <thead className="border-b border-line text-xs uppercase tracking-widest text-muted">
                    <tr>
                        <th className="px-5 py-3 font-medium">Название</th>
                        <th className="px-5 py-3 font-medium">Услуг</th>
                        <th className="px-5 py-3 text-right font-medium">Действия</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-line">
                    {categories.map((c) => {
                        const count = countOf(c.name);
                        return (
                            <tr key={c.id} className="hover:bg-surface-2/50 transition">
                                <td className="px-5 py-3 font-medium">{c.name}</td>
                                <td className="px-5 py-3 text-muted">{count}</td>
                                <td className="px-5 py-3">
                                    <RowActions
                                        onEdit={() => onEdit(c)}
                                        onDelete={() => onDelete(c)}
                                        deleteDisabled={count > 0}
                                        deleteHint="В категории есть услуги"
                                    />
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default CategoriesTable;