const API_BASE = "https://localhost:7145/todolist/api/v1/user";

export async function getAllTodos() {
    const res = await fetch(`${API_BASE}/list/all`);
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

export async function addTodo(data) {
    const res = await fetch(`${API_BASE}/add-list`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}

export async function updateStatus(status, body) {
    const res = await fetch(`${API_BASE}/update/${status}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error(await res.text());
    return res.json();
}