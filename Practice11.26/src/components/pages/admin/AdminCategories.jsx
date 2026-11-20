import { Plus } from "lucide-react";
import { useState } from "react";
import ErrorMessage from "../../common/ErrorMessage.jsx";
import CategoriesTable from "../../Admin/CategoriesTable.jsx";
import CategoryForm from "../../Admin/CategoryForm.jsx";
import ConfirmDialog from "../../Admin/ConfirmDialog.jsx";
import { deleteCategory } from "../../../api/categoriesApi.js";
import { useCategories } from "../../../hooks/useCategories.js";
import { useServices } from "../../../hooks/useServices.js";
import { createCategory } from "../../../api/categoriesApi.js";
import { updateCategory } from "../../../api/categoriesApi.js";
import { updateServices } from "../../../api/servicesApi.js";

function AdminCategories() {
    const { categories, loading, error, reload } = useCategories();
    const { services, reload: reloadServices } = useServices();
    const [toDelete, setToDelete] = useState(null);
    const [deleteError,setDeleteError] = useState("");
    const [form, setForm] = useState(null);
    const handleEdit = (category) => setForm (category);
    const handleDelete = (category) => {
        setDeleteError("");
        setToDelete(category);
    };

    async function confirmDelete() {
        if (services.some((s) => s.category === toDelete.name)) {
            return setDeleteError("В категории есть услуги, удалить нельзя");
        }
        try {
            await deleteCategory(toDelete.id);
            if (form?.id === toDelete.id) setForm(null);
            reload();
            setToDelete(null);
        } catch (err) {
            setDeleteError(err.message);
        }
    }

    async function handleSave(name) {
        if (form.id) { 
            await updateCategory(form.id, name );
            if (name !== form, name) {
                const affected = services.filter((s) => s.category === form.name);
                await Promise.all(affected.map((s) => updateServices(s.id, { category: name })));
            }
        } else {
            await createCategory(name);
        }
        reload();
        reloadServices();
        setForm(null);
    }

    return (
        <div>
            <div className="flex items-end justify-between gap-4">
                <div>
                    <p className="mb-1 text-xs uppercase tracking-widest text-muted">Каталог</p>
                    <h1 className="text-3xl font-semibold">Категории</h1>
                </div>
                <button
                    onClick={() => setForm({})}
                    className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white hover:bg-primary/85 transition cursor-pointer"
                >
                    <Plus className="h-4 w-4" />
                    Добавить категорию
                </button>
            </div>

            {form && (
                <CategoryForm
                    key={form.id ?? "new"}
                    initialName={form.name ?? ""}
                    takenNames={categories
                        .filter((c) => c.id !== form.id)
                        .map((c) => c.name.toLowerCase())}
                    onSave={handleSave}
                    onCancel={() => setForm(null)}
                />
            )}
             <div className="mt-6">
                {loading && <p className="text-mited">Загрузка...</p>}

                {error && (
                    <ErrorMessage title="Не удалось загрузить категории" message={error} onRetry={reload} />
                )}
                
                {!loading && !error && categories.length === 0 && (
                    <p className="py-10 text-center text-muted">Категорий пока нет</p>
                )}

                {!loading && !error && categories.length > 0 && (
                    <CategoriesTable 
                        categories={categories} 
                        services={services}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                )}
            </div>
            {toDelete && (
                <ConfirmDialog
                    title="Удалить категорию?"
                    text={`Категория «${toDelete.name}» будет удалена без возможности восстановления.`}
                    error={deleteError}
                    onConfirm={confirmDelete}
                    onCancel={() => setToDelete(null)}
                />
            )}
        </div>
    );
}

export default AdminCategories;