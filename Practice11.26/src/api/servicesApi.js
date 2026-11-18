const BASE_URL = "http://localhost:3001/services";
const jsonHeaders = { "Content-Type": "application/json" };

export async function getServices() {
    let res;
    try {
        res = await fetch(BASE_URL);
    } catch { 
        throw new Error("Нет связи с сервером, проверьте запущен ли он.");
    }
    if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
    return res.json();
}
