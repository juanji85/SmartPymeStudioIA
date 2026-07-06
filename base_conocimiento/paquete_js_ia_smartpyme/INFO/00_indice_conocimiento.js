// Índice principal para cargar toda la base de conocimiento desde una carpeta data
// Uso en Node.js: const knowledge = require('./data/00_indice_conocimiento');

const smartpymeNorte = require('./01_smartpyme_norte');
const sistemasParaPymes = require('./02_sistemas_para_pymes');
const promptsParaIA = require('./03_prompts_para_ia');
const plantillasDocumentosFormales = require('./04_plantillas_documentos_formales');
const marketingYVentas = require('./05_marketing_y_ventas');
const soporteTecnico = require('./06_soporte_tecnico');
const seguridadBuenasPracticas = require('./07_seguridad_buenas_practicas');
const inventarioErpCrm = require('./08_inventario_erp_crm');
const glosarioTecnologico = require('./09_glosario_tecnologico');
const preguntasFrecuentes = require('./10_preguntas_frecuentes');
const entrenamientoIntenciones = require('./11_entrenamiento_intenciones');

const knowledgeBase = {
  smartpymeNorte,
  sistemasParaPymes,
  promptsParaIA,
  plantillasDocumentosFormales,
  marketingYVentas,
  soporteTecnico,
  seguridadBuenasPracticas,
  inventarioErpCrm,
  glosarioTecnologico,
  preguntasFrecuentes,
  entrenamientoIntenciones,
  buscarPorTexto(texto) {
    const consulta = String(texto || '').toLowerCase();
    const grupos = [
      ...smartpymeNorte,
      ...sistemasParaPymes,
      ...promptsParaIA,
      ...plantillasDocumentosFormales,
      ...marketingYVentas,
      ...soporteTecnico,
      ...seguridadBuenasPracticas,
      ...inventarioErpCrm,
      ...glosarioTecnologico,
      ...preguntasFrecuentes,
      ...entrenamientoIntenciones
    ];
    return grupos.filter((item) => JSON.stringify(item).toLowerCase().includes(consulta));
  }
};

module.exports = knowledgeBase;
