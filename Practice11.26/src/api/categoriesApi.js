const jsonHeaders = { "Content-Type": "application/json" };
const BASE_URL = "http://localhost:3001/categories";

export async function createCategory(name) {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: jsonHeaders,
        body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
    return res.json();
}

export async function updateCategory(id, name) {
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PATCH",
        headers: jsonHeaders,
        body: JSON.stringify({ name }),
    });
    if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
    return res.json();
}

export async function getCategories() {
    let res;
    try {
        res = await fetch(BASE_URL);
    } catch {
        throw new Error("Нет связи с сервером, проверьте запущен ли он.");
    }
    if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
    return res.json();
}

export async function deleteCategory(id) {
    const res = await fetch(`${BASE_URL}/${id}`, {method: "DELETE" });
    if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
}