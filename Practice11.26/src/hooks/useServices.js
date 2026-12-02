import { useState, useEffect } from "react";
import { api } from "../api/index.js";

export function useServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api.services.getAll()
      .then(setServices)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [attempt]);

  const reload = () => setAttempt((n) => n + 1);

  return { services, loading, error, reload };
}
