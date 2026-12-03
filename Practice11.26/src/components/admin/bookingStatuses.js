export const statuses = {
  new: {
    label: "Новая",
    cls: "bg-primary/15 text-accent",
    next: "confirmed",
    action: "Подтвердить",
  },
  confirmed: {
    label: "Подтверждена",
    cls: "bg-sky-500/15 text-sky-500",
    prev: "new",
    next: "done",
    action: "Завершить",
  },
  done: {
    label: "Выполнена",
    cls: "bg-emerald-500/15 text-emerald-500",
    prev: "confirmed",
  },
};
