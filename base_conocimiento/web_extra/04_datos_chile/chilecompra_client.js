require("dotenv").config();
const fs = require("fs");
const path = require("path");

const CHILECOMPRA_TICKET = E2DD7500-0BF7-4ED5-9FDA-4BCF96E5B052;
const CHILECOMPRA_API_BASE =
  process.env.CHILECOMPRA_API_BASE || "https://api.mercadopublico.cl/servicios/v1/publico";

const CACHE_DIR = path.join(__dirname, "chilecompra_cache");

fs.mkdirSync(CACHE_DIR, { recursive: true });

function validarConfig() {
  if (!CHILECOMPRA_TICKET) {
    throw new Error("Falta CHILECOMPRA_TICKET en el archivo .env");
  }
}

async function consultarChileCompra(endpoint, params = {}) {
  validarConfig();

  const url = new URL(`${CHILECOMPRA_API_BASE}/${endpoint}`);

  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }

  url.searchParams.set("ticket", CHILECOMPRA_TICKET);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Error ChileCompra ${response.status}: ${response.statusText}`);
  }

  return response.json();
}

function guardar(nombreArchivo, data) {
  const filePath = path.join(CACHE_DIR, nombreArchivo);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
  return filePath;
}

async function descargarLicitacionesPorFecha(fechaDDMMYYYY) {
  const data = await consultarChileCompra("licitaciones.json", {
    fecha: fechaDDMMYYYY,
  });

  return guardar(`licitaciones_${fechaDDMMYYYY}.json`, data);
}

async function descargarOrdenesCompraPorFecha(fechaDDMMYYYY) {
  const data = await consultarChileCompra("ordenesdecompra.json", {
    fecha: fechaDDMMYYYY,
  });

  return guardar(`ordenes_compra_${fechaDDMMYYYY}.json`, data);
}

async function main() {
  const fecha = process.argv[2];

  if (!fecha) {
    console.log("Uso: node chilecompra_client.js DDMMYYYY");
    console.log("Ejemplo: node chilecompra_client.js 01072026");
    return;
  }

  const licitaciones = await descargarLicitacionesPorFecha(fecha);
  const ordenes = await descargarOrdenesCompraPorFecha(fecha);

  console.log("Archivos guardados:");
  console.log(licitaciones);
  console.log(ordenes);
}

if (require.main === module) {
  main().catch((error) => {
    console.error(error.message);
  });
}

module.exports = {
  consultarChileCompra,
  descargarLicitacionesPorFecha,
  descargarOrdenesCompraPorFecha,
};
