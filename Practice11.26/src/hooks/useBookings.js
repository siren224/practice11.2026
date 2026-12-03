import { api } from "../api/index.js";
import useResource from "./useResource.js";

export function useBookings() {
  const {
    data: bookings,
    setData: setBookings,
    ...resource
  } = useResource(api.bookings.getAll);

  const changeStatus = async (id, status) => {
    const updated = await api.bookings.update(id, { status });
    setBookings((prev) => prev.map((b) => (b.id === id ? updated : b)));
  };

  return { bookings, ...resource, changeStatus };
}
