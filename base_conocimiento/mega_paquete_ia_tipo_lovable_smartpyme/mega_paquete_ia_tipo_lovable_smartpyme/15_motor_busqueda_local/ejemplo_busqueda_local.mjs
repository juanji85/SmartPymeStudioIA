import { blueprintsSistemasSaaS } from "../04_blueprints_proyectos/blueprints_sistemas_saas.js";
import { buscarEnDataset, crearRespuestaConContexto } from "./buscador_local.mjs";

const pregunta = "quiero crear un sistema de inventario con stock crítico";
const resultados = buscarEnDataset(blueprintsSistemasSaaS, pregunta);

console.log(crearRespuestaConContexto(resultados, pregunta));
