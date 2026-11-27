// Cliente HTTP de la API propia. Siempre devuelve { ok, status, data } y nunca lanza excepciones.
export async function api(ruta, { method = 'GET', body, token } = {}) {
  try {
    const r = await fetch('/api' + ruta, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) },
      body: body ? JSON.stringify(body) : undefined
    });
    let data = null;
    try { data = await r.json(); } catch { /* 204 sin cuerpo */ }
    return { ok: r.ok, status: r.status, data };
  } catch {
    return { ok: false, status: 0, data: { error: 'Sin conexión con el servidor. Ejecuta: npm start' } };
  }
}
