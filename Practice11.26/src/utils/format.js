export const formatPrice = (n) => `${n.toLocaleString("ru-RU")} $`;

export const formatDate = (iso, options) =>
  new Date(iso).toLocaleDateString("ru-RU", options);
