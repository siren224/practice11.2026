import { useState, useEffect } from "react";
import { getBookings } from "../api/bookingsApi.js";

export function useBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getBookings()
      .then(setBookings)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [attempt]);

  const reload = () => setAttempt((n) => n + 1);

  return { bookings, loading, error, reload };
}
