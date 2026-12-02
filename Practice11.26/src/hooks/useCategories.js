import { useState, useEffect } from "react";
import { api } from "../api/index.js";

export function useCategories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setLoading(true);
    setError(null);
    api.categories.getAll()
      .then(setCategories)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [attempt]);

  const reload = () => setAttempt((n) => n + 1);

  const addCategory = async (name) => {
    const created = await api.categories.create({ name });
    setCategories((prev) => [...prev, created]);
  };

  const renameCategory = async (id, name) => {
    const updated = await api.categories.update(id, { name });
    setCategories((prev) => prev.map((c) => (c.id === id ? updated : c)));
  };

  const removeCategory = async (id) => {
    await api.categories.remove(id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  return {
    categories,
    loading,
    error,
    reload,
    addCategory,
    renameCategory,
    removeCategory,
  };
}
