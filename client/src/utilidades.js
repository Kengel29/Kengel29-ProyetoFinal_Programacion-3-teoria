export const MESES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
export const ETQ = { critico: '🔴 Crítico', precaucion: '🟠 Precaución', abierto: '🟢 Libre' };

export const emo = t => {
  t = t.toLowerCase();
  return /café|cafe/.test(t) ? '☕' : /aguacate/.test(t) ? '🥑' : /mango/.test(t) ? '🥭' : /tomate|pimiento|invernadero|vegetal/.test(t) ? '🍅' : /cebolla/.test(t) ? '🧅' : '🌱';
};

export const rango = e =>
  e.mesInicio === 1 && e.mesFin === 12 ? 'Todo el año'
  : e.mesInicio === e.mesFin ? MESES[e.mesInicio - 1]
  : `${MESES[e.mesInicio - 1]} a ${MESES[e.mesFin - 1]}`;

// Esquema de cada recurso: define el formulario y la validación del cliente (la API valida de nuevo).
export const ESQUEMAS = {
  eventos: { nombre: 'evento', campos: [
    { k: 'titulo', etiqueta: 'Título', tipo: 'texto' }, { k: 'lugar', etiqueta: 'Lugar', tipo: 'texto' },
    { k: 'zonaId', etiqueta: 'Zona', tipo: 'zona' }, { k: 'mesInicio', etiqueta: 'Mes de inicio', tipo: 'mes' },
    { k: 'mesFin', etiqueta: 'Mes de fin', tipo: 'mes' }, { k: 'descripcion', etiqueta: 'Descripción', tipo: 'area' }] },
  cultivos: { nombre: 'cultivo', campos: [
    { k: 'nombre', etiqueta: 'Nombre', tipo: 'texto' }, { k: 'variedades', etiqueta: 'Variedades', tipo: 'texto' },
    { k: 'comunidades', etiqueta: 'Comunidades', tipo: 'texto' }, { k: 'altitud', etiqueta: 'Altitud (ej. 0 a 200 msnm)', tipo: 'texto' },
    { k: 'zonaId', etiqueta: 'Zona', tipo: 'zona' }] },
  alertas: { nombre: 'alerta de carretera', campos: [
    { k: 'via', etiqueta: 'Vía', tipo: 'texto' }, { k: 'estado', etiqueta: 'Estado', tipo: 'estado' },
    { k: 'detalle', etiqueta: 'Detalle', tipo: 'area' }, { k: 'zonaId', etiqueta: 'Zona', tipo: 'zona' }] }
};

// Devuelve la lista de errores de un formulario (misma regla que el servidor).
export function validarFormulario(rec, valores) {
  const errores = [];
  for (const { k, etiqueta, tipo } of ESQUEMAS[rec].campos) {
    const v = valores[k];
    if (v === '' || v === undefined || v === null) { errores.push(`${etiqueta} es obligatorio`); continue; }
    if ((tipo === 'texto' || tipo === 'area') && (String(v).trim().length < 2 || String(v).length > 300))
      errores.push(`${etiqueta} debe tener de 2 a 300 caracteres`);
  }
  return errores;
}
