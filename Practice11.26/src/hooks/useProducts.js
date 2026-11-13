import { useState, useEffect } from "react";
import { getProducts } from "../api/productsApi.js";

export function useProducts() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [attempt, setAttempt] = useState(0);
    
    useEffect(() => {
        setLoading(true);
        setError(null);
        getProducts()
            .then(setProducts)
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, [attempt]);

    const reload = () => setAttempt((n) => n + 1);

    return { products, loading, error, reload };
}