function ConfirmDialog({ title, text, confirmText = "Удалить", error, onConfirm, onCancel }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div onClick={onCancel} className="absolute inset-0 bg-black/50" />

            <div className="relative w-full max-w-sm rounded-2xl border border-line bg-surface p-6">
                <h2 className="text-lg font-semibold">{title}</h2>
                <p className="mt-2 text-sm text-muted">{text}</p>
                {error && <p className="mt-2 text-sm text-red-500">{error}</p>}

                <div className="mt-5 flex justify-end gap-2">
                    <button
                        onClick={onCancel}
                        className="rounded-lg border border-line px-4 py-2 text-sm hover:bg-surface-2 transition cursor-pointer"
                    >
                        Отмена
                    </button>
                    <button
                        onClick={onConfirm}
                        className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white hover:bg-red-600 transition cursor-pointer"
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ConfirmDialog;