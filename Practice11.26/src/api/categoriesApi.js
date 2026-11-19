const BASE_URL = "http://localhost:3001/categories";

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