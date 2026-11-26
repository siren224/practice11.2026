import { useState } from "react";
import { updateBookingStatus } from "../api/bookingsApi";

const defaultFilters = { search: "", status: "all", order: "new" };

export function useBookingFilters(bookings, services) {
  const [filters, setFilters] = useState(defaultFilters);
  const update = (key, value) => setFilters({ ...filters, [key]: value });
  const reset = () => setFilters(defaultFilters);

  const query = filters.search.trim().toLowerCase();
  const serviceName = (b) =>
    services.find((s) => s.id === b.serviceId)?.name ?? "";

  const visible = bookings
    .filter((b) => filters.status === "all" || b.status === filters.status)
    .filter(
      (b) =>
        !query ||
        b.client.toLowerCase().includes(query) ||
        serviceName(b).toLowerCase().includes(query) ||
        b.id === query.replace("№", ""),
    )
    .sort((a, b) =>
      filters.order === "new"
        ? b.date.localeCompare(a.date)
        : a.date.localeCompare(b.date),
    );

  return { filters, update, reset, visible };
}
