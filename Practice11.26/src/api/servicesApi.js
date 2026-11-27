const BASE_URL = "http://localhost:3001/services";
const jsonHeaders = { "Content-Type": "application/json" };

export async function updateServices(id, data) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PATCH",
    headers: jsonHeaders,
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
  return res.json();
}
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

export async function createService(data) {
  let res;
  try {
    res = await fetch(BASE_URL, {
      method: "POST",
      headers: jsonHeaders,
      body: JSON.stringify(data),
    });
  } catch {
    throw new Error("Нет связи с сервером, проверьте запущен ли он.");
  }
  if (!res.ok) throw new Error(`Ошибка сервера: ${res.status}`);
  return res.json();
}
