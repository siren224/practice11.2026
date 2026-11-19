import { useState, useEffect } from "react";
import { getCategories } from "../api/categoriesApi.js";

export function useCategories() {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [attempt, setAttempt] = useState(0);
    
    useEffect(() => {
        setLoading(true);
        setError(null);
        geteCategories()
            .then(setCategories)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [attempt]);

    const reload = () => setAttempt((n) => n + 1);

    return { categories, loading, error, reload };
}