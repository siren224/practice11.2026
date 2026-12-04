export const statuses = {
  new: {
    label: "Новая",
    color: "var(--primary)",
    cls: "bg-primary/15 text-accent",
    next: "confirmed",
    action: "Подтвердить",
  },
  confirmed: {
    label: "Подтверждена",
    color: "#0ea5e9",
    cls: "bg-sky-500/15 text-sky-500",
    prev: "new",
    next: "done",
    action: "Завершить",
  },
  done: {
    label: "Выполнена",
    color: "#10b981",
    cls: "bg-emerald-500/15 text-emerald-500",
    prev: "confirmed",
  },
};
