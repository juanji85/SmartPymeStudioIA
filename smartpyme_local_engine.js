const path = require("path");
const fs = require("fs");

const BASE_CONOCIMIENTO_ROOT = path.join(__dirname, "base_conocimiento");

const RUTAS_BASE_LOCAL = {
  megaPaquete: path.join(
    BASE_CONOCIMIENTO_ROOT,
    "mega_paquete_ia_tipo_lovable_smartpyme",
    "mega_paquete_ia_tipo_lovable_smartpyme"
  ),

  imagenes: path.join(
    BASE_CONOCIMIENTO_ROOT,
    "paquete_imagenes_ia_smartpyme",
    "paquete_imagenes_ia_smartpyme",
    "imagenes"
  ),

  paqueteJs: path.join(
    BASE_CONOCIMIENTO_ROOT,
    "paquete_js_ia_smartpyme",
    "INFO"
  ),
};

const EXTENSIONES_TEXTO = [
  ".js",
  ".json",
  ".txt",
  ".md",
  ".html",
  ".css",
  ".csv",
];

const EXTENSIONES_IMAGEN = [
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".gif",
  ".svg",
];

let cacheIndice = null;
let cacheCreadoEn = 0;
const CACHE_MS = 15000;

function normalizarLocal(texto) {
  return String(texto || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "");
}

function existeRuta(ruta) {
  try {
    return fs.existsSync(ruta);
  } catch {
    return false;
  }
}

function obtenerExtension(rutaArchivo) {
  return path.extname(rutaArchivo || "").toLowerCase();
}

function recorrerCarpetaRecursiva(carpeta, archivos = []) {
  if (!existeRuta(carpeta)) {
    return archivos;
  }

  const elementos = fs.readdirSync(carpeta, { withFileTypes: true });

  for (const elemento of elementos) {
    const rutaCompleta = path.join(carpeta, elemento.name);

    if (elemento.isDirectory()) {
      recorrerCarpetaRecursiva(rutaCompleta, archivos);
      continue;
    }

    const extension = obtenerExtension(rutaCompleta);

    if (
      EXTENSIONES_TEXTO.includes(extension) ||
      EXTENSIONES_IMAGEN.includes(extension)
    ) {
      archivos.push(rutaCompleta);
    }
  }

  return archivos;
}

function leerTextoSeguro(rutaArchivo, limiteCaracteres = 6000) {
  try {
    const extension = obtenerExtension(rutaArchivo);

    if (!EXTENSIONES_TEXTO.includes(extension)) {
      return "";
    }

    const contenido = fs.readFileSync(rutaArchivo, "utf8");
    return contenido.slice(0, limiteCaracteres);
  } catch {
    return "";
  }
}

function obtenerTipoArchivo(rutaArchivo) {
  const extension = obtenerExtension(rutaArchivo);

  if (EXTENSIONES_IMAGEN.includes(extension)) {
    return "imagen";
  }

  if (EXTENSIONES_TEXTO.includes(extension)) {
    return "texto";
  }

  return "otro";
}

function crearUrlPublicaBaseConocimiento(rutaArchivo) {
  const relativa = path
    .relative(BASE_CONOCIMIENTO_ROOT, rutaArchivo)
    .split(path.sep)
    .map(encodeURIComponent)
    .join("/");

  return `/base_conocimiento/${relativa}`;
}

function crearIndiceBaseLocal(forzar = false) {
  const ahora = Date.now();

  if (!forzar && cacheIndice && ahora - cacheCreadoEn < CACHE_MS) {
    return cacheIndice;
  }

  const indice = [];

  for (const [grupo, rutaBase] of Object.entries(RUTAS_BASE_LOCAL)) {
    if (!existeRuta(rutaBase)) {
      indice.push({
        grupo,
        existe: false,
        rutaBase,
        error: "Carpeta no encontrada",
      });

      continue;
    }

    const archivos = recorrerCarpetaRecursiva(rutaBase);

    for (const rutaArchivo of archivos) {
      const tipo = obtenerTipoArchivo(rutaArchivo);
      const extension = obtenerExtension(rutaArchivo);
      const nombre = path.basename(rutaArchivo);
      const rutaRelativa = path.relative(BASE_CONOCIMIENTO_ROOT, rutaArchivo);
      const contenido = tipo === "texto" ? leerTextoSeguro(rutaArchivo) : "";

      indice.push({
        grupo,
        existe: true,
        tipo,
        nombre,
        extension,
        rutaRelativa,
        rutaCompleta: rutaArchivo,
        urlPublica: crearUrlPublicaBaseConocimiento(rutaArchivo),
        caracteres: contenido.length,
        resumenTexto: contenido.slice(0, 900),
        busqueda: normalizarLocal(
          nombre + " " + rutaRelativa + " " + contenido.slice(0, 3500)
        ),
      });
    }
  }

  cacheIndice = indice;
  cacheCreadoEn = ahora;

  return indice;
}

function buscarEnBaseLocal(consulta, limite = 12) {
  const query = normalizarLocal(consulta);

  if (!query.trim()) {
    return [];
  }

  const palabras = query
    .split(/\s+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .filter((p) => p.length >= 3);

  const indice = crearIndiceBaseLocal();

  return indice
    .filter((item) => item.existe && item.busqueda)
    .map((item) => {
      let puntaje = 0;
      const nombreNormalizado = normalizarLocal(item.nombre);
      const rutaNormalizada = normalizarLocal(item.rutaRelativa);

      for (const palabra of palabras) {
        if (nombreNormalizado.includes(palabra)) {
          puntaje += 8;
        }

        if (rutaNormalizada.includes(palabra)) {
          puntaje += 5;
        }

        if (item.busqueda.includes(palabra)) {
          puntaje += 2;
        }
      }

      if (item.tipo === "texto") {
        puntaje += 1;
      }

      return {
        ...item,
        puntaje,
      };
    })
    .filter((item) => item.puntaje > 0)
    .sort((a, b) => b.puntaje - a.puntaje)
    .slice(0, limite)
    .map((item) => ({
      grupo: item.grupo,
      tipo: item.tipo,
      nombre: item.nombre,
      extension: item.extension,
      rutaRelativa: item.rutaRelativa,
      urlPublica: item.urlPublica,
      caracteres: item.caracteres,
      resumenTexto: item.resumenTexto,
      puntaje: item.puntaje,
    }));
}

function obtenerContextoLocal(promptUsuario) {
  const resultados = buscarEnBaseLocal(promptUsuario, 14);

  const textos = resultados
    .filter((item) => item.tipo === "texto")
    .slice(0, 8)
    .map((item) => ({
      nombre: item.nombre,
      grupo: item.grupo,
      rutaRelativa: item.rutaRelativa,
      resumenTexto: item.resumenTexto,
    }));

  const imagenes = resultados
    .filter((item) => item.tipo === "imagen")
    .slice(0, 8)
    .map((item) => ({
      nombre: item.nombre,
      grupo: item.grupo,
      rutaRelativa: item.rutaRelativa,
      urlPublica: item.urlPublica,
    }));

  return {
    totalResultados: resultados.length,
    textos,
    imagenes,
  };
}

function solicitudEsCompleja(promptUsuario) {
  const prompt = normalizarLocal(promptUsuario);

  const palabrasComplejas = [
    "login",
    "inicio de sesion",
    "autenticacion",
    "roles",
    "base de datos",
    "mysql",
    "postgres",
    "sqlite",
    "backend",
    "api",
    "crud",
    "crear editar eliminar",
    "panel admin",
    "administrador",
    "dashboard funcional",
    "sistema completo",
    "app completa",
    "aplicacion completa",
    "carrito funcional",
    "pago",
    "mercado pago",
    "stripe",
    "webpay",
    "transbank",
    "facturacion",
    "boleta",
    "pdf",
    "subir archivos",
    "cargar imagenes",
    "correo automatico",
    "notificaciones",
    "tiempo real",
    "socket",
    "multiusuario",
    "reservas funcionales",
    "agenda funcional",
    "calendario funcional",
  ];

  return palabrasComplejas.some((palabra) => prompt.includes(palabra));
}

function crearPromptEnriquecidoLocal(promptUsuario) {
  const contexto = obtenerContextoLocal(promptUsuario);

  return `${promptUsuario}

INSTRUCCION INTERNA:
Antes de crear, usa esta base de conocimiento local como referencia.
No copies textos completos. Usa la información solo para mejorar estructura, secciones, nombres, ideas, productos, servicios e imágenes.

CONTEXTO LOCAL:
${JSON.stringify(contexto, null, 2)}
`;
}

function generarPropuestaLocal(promptUsuario) {
  const contexto = obtenerContextoLocal(promptUsuario);
  const esCompleja = solicitudEsCompleja(promptUsuario);

  const textos = contexto.textos
    .map((item, index) => `${index + 1}. ${item.nombre} (${item.grupo})`)
    .join("\n");

  const imagenes = contexto.imagenes
    .map((item, index) => `${index + 1}. ${item.nombre} (${item.grupo})`)
    .join("\n");

  return `PROPUESTA GENERADA CON BASE LOCAL SMARTPYME

1. Solicitud recibida:
${promptUsuario}

2. Motor sugerido:
${esCompleja ? "La solicitud parece avanzada. Puede requerir OpenAI si deseas código funcional completo." : "La solicitud puede resolverse con plantillas locales, sin gastar créditos de OpenAI."}

3. Información encontrada en la base local:
Textos o códigos relacionados:
${textos || "No se encontraron textos específicos, se usará plantilla local general."}

Imágenes relacionadas:
${imagenes || "No se encontraron imágenes específicas, se usará diseño visual por defecto."}

4. Recomendación:
Usar el botón Crear proyecto real para generar primero con motor local.
Si luego necesitas login, base de datos, CRUD, pagos o panel administrador funcional, recién conviene activar OpenAI.

5. Siguiente paso:
Crear el proyecto con base local y revisar el resultado generado en la vista previa.`;
}

function registrarEndpointsBaseLocal(app) {
  app.get("/api/base-local", (req, res) => {
    const indice = crearIndiceBaseLocal(true);

    res.json({
      exito: true,
      resumen: {
        totalArchivos: indice.filter((item) => item.existe).length,
        textos: indice.filter((item) => item.existe && item.tipo === "texto").length,
        imagenes: indice.filter((item) => item.existe && item.tipo === "imagen").length,
        carpetasNoEncontradas: indice.filter((item) => item.existe === false),
        rutas: RUTAS_BASE_LOCAL,
      },
      archivos: indice
        .filter((item) => item.existe)
        .map((item) => ({
          grupo: item.grupo,
          tipo: item.tipo,
          nombre: item.nombre,
          extension: item.extension,
          rutaRelativa: item.rutaRelativa,
          urlPublica: item.urlPublica,
          caracteres: item.caracteres,
        })),
    });
  });

  app.get("/api/base-local/buscar", (req, res) => {
    const q = req.query.q || "";
    const limite = Number(req.query.limite || 12);

    res.json({
      exito: true,
      consulta: q,
      resultados: buscarEnBaseLocal(q, limite),
    });
  });

  app.get("/api/base-local/contexto", (req, res) => {
    const prompt = req.query.prompt || "";

    res.json({
      exito: true,
      prompt,
      esCompleja: solicitudEsCompleja(prompt),
      contexto: obtenerContextoLocal(prompt),
    });
  });
}

module.exports = {
  BASE_CONOCIMIENTO_ROOT,
  RUTAS_BASE_LOCAL,
  crearIndiceBaseLocal,
  buscarEnBaseLocal,
  obtenerContextoLocal,
  crearPromptEnriquecidoLocal,
  solicitudEsCompleja,
  generarPropuestaLocal,
  registrarEndpointsBaseLocal,
};
