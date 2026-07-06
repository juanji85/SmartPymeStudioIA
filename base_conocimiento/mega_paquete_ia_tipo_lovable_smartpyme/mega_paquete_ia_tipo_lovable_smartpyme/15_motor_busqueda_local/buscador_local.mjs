export function normalizarTexto(texto = "") {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9ñ\s]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function buscarEnDataset(dataset = [], consulta = "", opciones = {}) {
  const q = normalizarTexto(consulta);
  const palabras = q.split(" ").filter(Boolean);

  const limite = opciones.limite || 10;

  return dataset
    .map((item) => {
      const texto = normalizarTexto(JSON.stringify(item));
      const puntaje = palabras.reduce((total, palabra) => {
        if (texto.includes(palabra)) return total + 2;
        return total;
      }, 0);

      return { ...item, puntaje };
    })
    .filter((item) => item.puntaje > 0)
    .sort((a, b) => b.puntaje - a.puntaje)
    .slice(0, limite);
}

export function crearRespuestaConContexto(contextos = [], pregunta = "") {
  return {
    pregunta,
    contextos_usados: contextos.length,
    instrucciones: [
      "Usa solo el contexto relevante.",
      "Si falta información, indica qué falta.",
      "Entrega respuesta clara y accionable.",
      "Cuando corresponda, entrega estructura de archivos o pasos."
    ],
    contexto: contextos
  };
}
