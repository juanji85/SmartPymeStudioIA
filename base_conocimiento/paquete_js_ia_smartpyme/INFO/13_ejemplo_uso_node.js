// Ejemplo simple de uso con Node.js
// Guardar este archivo fuera o dentro de la carpeta data y ejecutar con node si corresponde.

const knowledge = require('./00_indice_conocimiento');

const resultados = knowledge.buscarPorTexto('stock crítico');
console.log('Resultados encontrados:', resultados.length);
console.log(resultados);
