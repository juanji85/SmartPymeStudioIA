import { intencionesPrincipales } from "./intenciones_principales.js";

export function detectarIntencion(texto = "") {
  const consulta = texto.toLowerCase();

  const resultados = intencionesPrincipales.map((item) => {
    const puntaje = item.palabras_clave.reduce((total, palabra) => {
      return consulta.includes(palabra.toLowerCase()) ? total + 1 : total;
    }, 0);

    return { ...item, puntaje };
  });

  return resultados
    .filter((item) => item.puntaje > 0)
    .sort((a, b) => b.puntaje - a.puntaje)[0] || {
      intencion: "general",
      cargar: ["01_nucleo_identidad", "02_motor_prompts"],
      salida: "Respuesta general clara y ordenada",
      puntaje: 0
    };
}
