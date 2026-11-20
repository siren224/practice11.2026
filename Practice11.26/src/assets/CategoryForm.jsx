import { useState } from "react";

function CategoryForm({ initialName = "", takenNames, onSave, onCancel }) {
    const [name, setName] = useState(initialName);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        const value = name.trim();

        if (!value) return setError("Введите имя");
        if (takenNames.includes(value.toLocaleLowerCase())) return setError("Такая категория уже есть");
        
        setSaving(true);
        try {
            await onSave(value);
        } catch (err) {
            setError(err.message);
            setSaving(false);
        }
    }
    
    return (
        <form onSubmit={handleSubmit} className="mt-6 rounded-2xl border border-line bg-surface p-5">
            <h2 className="mb-3 font-semibold">
                {initialName ? "Переименовать категорию" : "Новая категория"}
            </h2>
            <input
                autoFocus
                value={name}
                onChange={(e) => { setName(e.target.value); setError(""); }}
                placeholder="Название категории"
                className="w-full rounded-xl bg-surface-2 px-4 py-2.5 text-sm outline-none"
            />
            {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

            <div className="mt-4 flex gap-2">
                <button 
                    type="submit"
                    disabled={saving}
                    className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/85 transition cursor-pointer disabled:opacity-50"
                >
                    {saving ? "Сохраняю..." : "Сохранить"}
                </button>
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-line px-4 py-2 text-sm hover:bg-surface-2 transition cursor-pointer"
                >
                    Отмена
                </button>
            </div>
        </form>
    );
}

export default CategoryForm;