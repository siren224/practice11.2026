import { useState, useEffect } from "react";
import { api } from "../api/index.js";

export function useBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api.bookings.getAll()
      .then(setBookings)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [attempt]);

  const reload = () => setAttempt((n) => n + 1);

  const changeStatus = async (id, status) => {
    const updated = await api.bookings.update(id, { status });
    setBookings((prev) => prev.map((b) => (b.id === id ? updated : b)));
  };

  return { bookings, loading, error, reload, changeStatus };
}
