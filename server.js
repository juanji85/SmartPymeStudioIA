const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const OpenAI = require("openai");

const {
  BASE_CONOCIMIENTO_ROOT,
  registrarEndpointsBaseLocal,
  obtenerContextoLocal,
  crearPromptEnriquecidoLocal,
  solicitudEsCompleja,
  generarPropuestaLocal,
} = require("./smartpyme_local_engine");

const {
  esSolicitudERP,
  generarERPConLocalStorage,
} = require("./smartpyme_erp_generator");

const app = express();

const PORT = process.env.PORT || 3001;
const PROJECTS_ROOT = path.join(__dirname, "proyectos-generados");
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.static(path.join(__dirname, "public")));
app.use("/proyectos", express.static(PROJECTS_ROOT));
app.use("/base_conocimiento", express.static(BASE_CONOCIMIENTO_ROOT));

registrarEndpointsBaseLocal(app);

fs.mkdirSync(PROJECTS_ROOT, { recursive: true });

function slugify(text) {
  return (
    String(text || "")
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .toLowerCase() || "proyecto-smartpyme"
  );
}

function verificarOpenAIKey() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("Falta configurar OPENAI_API_KEY en el archivo .env");
  }
}

function resolveProjectFilePath(projectDir, filePath) {
  const targetPath = path.resolve(projectDir, filePath);
  const relativePath = path.relative(projectDir, targetPath);

  if (relativePath.startsWith("..") || path.isAbsolute(relativePath)) {
    throw new Error(`Ruta no permitida: ${filePath}`);
  }

  return targetPath;
}

function manejarError(error, res, mensajeBase) {
  console.error("Error:", error);

  return res.status(500).json({
    error: `${mensajeBase} ${error.message || "Error desconocido."}`,
  });
}

async function generarTextoConOpenAI(promptUsuario) {
  verificarOpenAIKey();

  const response = await openai.chat.completions.create({
    model: OPENAI_MODEL,
    messages: [
      {
        role: "system",
        content:
          "Eres SmartPyme Studio IA, un asistente experto en crear páginas web, aplicaciones web, sistemas de gestión, dashboards y soluciones digitales para pymes chilenas. Responde siempre en español claro, profesional y accionable.",
      },
      {
        role: "user",
        content: `
SOLICITUD DEL USUARIO:
${promptUsuario}

Genera una propuesta profesional con esta estructura:

1. Nombre sugerido del proyecto.
2. Objetivo del proyecto.
3. Rubro detectado.
4. Secciones recomendadas.
5. Funcionalidades sugeridas.
6. Archivos que se podrían crear.
7. Diseño visual recomendado.
8. Recomendaciones comerciales.
9. Siguiente paso técnico.

No generes archivos reales todavía en esta respuesta. Solo entrega una propuesta clara, ordenada y útil.
        `,
      },
    ],
    max_tokens: 1400,
  });

  const resultado = response.choices?.[0]?.message?.content;

  if (!resultado) {
    throw new Error("OpenAI no devolvió una respuesta válida.");
  }

  return resultado;
}


async function generarProyectoAvanzadoConOpenAI(promptUsuario, contextoLocal) {
  verificarOpenAIKey();

  const response = await openai.chat.completions.create({
    model: OPENAI_MODEL,
    messages: [
      {
        role: "system",
        content:
          "Eres un generador experto de proyectos web. Debes responder solo JSON válido, sin markdown, sin explicación y sin texto adicional.",
      },
      {
        role: "user",
        content: `
Crea un proyecto web profesional basado en esta solicitud:

${promptUsuario}

Usa como apoyo esta base local:
${JSON.stringify(contextoLocal, null, 2)}

Devuelve solo un JSON válido con esta estructura exacta:

{
  "nombreProyecto": "Nombre del proyecto",
  "index_html": "contenido completo de index.html",
  "style_css": "contenido completo de style.css",
  "app_js": "contenido completo de app.js"
}

Reglas:
1. No uses markdown.
2. No expliques nada fuera del JSON.
3. No incluyas backticks.
4. El HTML debe enlazar style.css y app.js.
5. El diseño debe ser responsive, moderno y profesional.
6. Si la solicitud pide funciones muy avanzadas, crea una maqueta visual funcional en frontend.
        `,
      },
    ],
    temperature: 0.4,
    max_tokens: 4000,
  });

  const contenido = response.choices?.[0]?.message?.content;

  if (!contenido) {
    throw new Error("OpenAI no devolvió contenido para el proyecto avanzado.");
  }

  let limpio = contenido.trim();

  if (limpio.startsWith("```")) {
    limpio = limpio
      .replace(/^```json/i, "")
      .replace(/^```/i, "")
      .replace(/```$/i, "")
      .trim();
  }

  const payload = JSON.parse(limpio);

  if (!payload.index_html || !payload.style_css || !payload.app_js) {
    throw new Error("El JSON generado por OpenAI no contiene los archivos requeridos.");
  }

  return payload;
}


function obtenerNombreNegocio(promptUsuario) {
  const prompt = String(promptUsuario || "").toLowerCase();

  if (prompt.includes("ferrenorte")) {
    return "FerreNorte";
  }

  if (prompt.includes("smartpyme")) {
    return "SmartPyme Norte";
  }

  return "SmartPyme Negocio";
}

function obtenerCiudad(promptUsuario) {
  const prompt = String(promptUsuario || "").toLowerCase();

  if (prompt.includes("calama")) {
    return "Calama";
  }

  if (prompt.includes("antofagasta")) {
    return "Antofagasta";
  }

  if (prompt.includes("arica")) {
    return "Arica";
  }

  return "tu ciudad";
}

function esRubroFerreteria(promptUsuario) {
  const prompt = String(promptUsuario || "").toLowerCase();

  return (
    prompt.includes("ferreter") ||
    prompt.includes("herramienta") ||
    prompt.includes("material") ||
    prompt.includes("construccion") ||
    prompt.includes("construcción") ||
    prompt.includes("gasfiter") ||
    prompt.includes("pintura")
  );
}

function generarPlantillaFerreteria(promptUsuario) {
  const nombreNegocio = obtenerNombreNegocio(promptUsuario);
  const ciudad = obtenerCiudad(promptUsuario);

  return {
    nombreProyecto: `${nombreNegocio} Landing Page`,
    index_html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${nombreNegocio} | Ferretería en ${ciudad}</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="site-header">
    <nav class="nav">
      <a href="#" class="logo">
        <span class="logo-icon">🔧</span>
        <span>${nombreNegocio}</span>
      </a>

      <button class="menu-toggle" id="menuToggle" aria-label="Abrir menú">☰</button>

      <div class="nav-links" id="navLinks">
        <a href="#beneficios">Beneficios</a>
        <a href="#catalogo">Catálogo</a>
        <a href="#categorias">Categorías</a>
        <a href="#cotizacion">Cotizar</a>
        <a href="#contacto">Contacto</a>
        <a class="nav-cta" href="https://wa.me/56912345678?text=Hola,%20quiero%20cotizar%20productos%20en%20${encodeURIComponent(nombreNegocio)}" target="_blank">WhatsApp</a>
      </div>
    </nav>
  </header>

  <main>
    <section class="hero">
      <div class="hero-content reveal">
        <span class="eyebrow">Ferretería premium en ${ciudad}</span>
        <h1>Construye, repara y equipa tu proyecto con ${nombreNegocio}</h1>
        <p>
          Herramientas, materiales de construcción, seguridad industrial, iluminación,
          pinturas y gasfitería con atención rápida, precios competitivos y despacho en ${ciudad}.
        </p>

        <div class="hero-actions">
          <a class="btn primary" href="#cotizacion">Solicitar cotización</a>
          <a class="btn secondary" href="#catalogo">Ver catálogo</a>
        </div>

        <div class="trust-row">
          <span>✅ Stock disponible</span>
          <span>🚚 Despacho en ${ciudad}</span>
          <span>💬 Cotiza por WhatsApp</span>
        </div>
      </div>

      <div class="hero-panel reveal">
        <div class="panel-header">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <h3>Cotización express</h3>

        <div class="quote-item">
          <span>Taladro inalámbrico</span>
          <strong>$45.990</strong>
        </div>

        <div class="quote-item">
          <span>Cemento 25 kg</span>
          <strong>$8.990</strong>
        </div>

        <div class="quote-item">
          <span>Casco de seguridad</span>
          <strong>$12.500</strong>
        </div>

        <div class="panel-total">
          <span>Total estimado</span>
          <strong>$67.480</strong>
        </div>
      </div>
    </section>

    <section class="stats">
      <article>
        <strong>+1.200</strong>
        <span>Productos disponibles</span>
      </article>

      <article>
        <strong>24 h</strong>
        <span>Despacho coordinado</span>
      </article>

      <article>
        <strong>6</strong>
        <span>Categorías principales</span>
      </article>

      <article>
        <strong>100%</strong>
        <span>Atención personalizada</span>
      </article>
    </section>

    <section id="beneficios" class="section">
      <div class="section-heading reveal">
        <span class="eyebrow">Beneficios</span>
        <h2>Compra más rápido, cotiza mejor y recibe asistencia real</h2>
        <p>
          Una experiencia pensada para maestros, constructoras, hogares y empresas que necesitan
          soluciones rápidas y confiables.
        </p>
      </div>

      <div class="benefit-grid">
        <article class="card reveal">
          <span class="card-icon">🚚</span>
          <h3>Despacho en ${ciudad}</h3>
          <p>Coordinamos entrega de productos y materiales según disponibilidad y sector.</p>
        </article>

        <article class="card reveal">
          <span class="card-icon">💬</span>
          <h3>Cotización por WhatsApp</h3>
          <p>Envía tu lista de productos y recibe orientación rápida para tu proyecto.</p>
        </article>

        <article class="card reveal">
          <span class="card-icon">🧰</span>
          <h3>Catálogo variado</h3>
          <p>Herramientas, construcción, electricidad, pinturas, seguridad y gasfitería.</p>
        </article>

        <article class="card reveal">
          <span class="card-icon">🏗️</span>
          <h3>Atención para obras</h3>
          <p>Apoyo comercial para compras recurrentes, obras menores y proyectos empresariales.</p>
        </article>
      </div>
    </section>

    <section id="catalogo" class="section alt">
      <div class="section-heading reveal">
        <span class="eyebrow">Catálogo visual</span>
        <h2>Productos destacados para construir, reparar y mantener</h2>
      </div>

      <div class="product-grid">
        <article class="product-card reveal">
          <div class="product-visual">🔩</div>
          <span class="badge">Herramientas</span>
          <h3>Taladro inalámbrico 20V</h3>
          <p>Potente, liviano y perfecto para trabajos en obra o casa.</p>
          <strong>$45.990</strong>
          <button>Cotizar producto</button>
        </article>

        <article class="product-card reveal">
          <div class="product-visual">🧱</div>
          <span class="badge">Construcción</span>
          <h3>Cemento alta resistencia</h3>
          <p>Formato 25 kg para reparaciones, radieres y trabajos generales.</p>
          <strong>$8.990</strong>
          <button>Cotizar producto</button>
        </article>

        <article class="product-card reveal">
          <div class="product-visual">🦺</div>
          <span class="badge">Seguridad</span>
          <h3>Kit seguridad industrial</h3>
          <p>Casco, guantes, lentes y elementos básicos de protección.</p>
          <strong>$24.990</strong>
          <button>Cotizar producto</button>
        </article>

        <article class="product-card reveal">
          <div class="product-visual">💡</div>
          <span class="badge">Iluminación</span>
          <h3>Foco LED exterior</h3>
          <p>Iluminación eficiente para patios, bodegas y locales comerciales.</p>
          <strong>$15.990</strong>
          <button>Cotizar producto</button>
        </article>

        <article class="product-card reveal">
          <div class="product-visual">🎨</div>
          <span class="badge">Pinturas</span>
          <h3>Pintura lavable interior</h3>
          <p>Terminación profesional para hogares, oficinas y locales.</p>
          <strong>$28.990</strong>
          <button>Cotizar producto</button>
        </article>

        <article class="product-card reveal">
          <div class="product-visual">🚿</div>
          <span class="badge">Gasfitería</span>
          <h3>Kit reparación sanitaria</h3>
          <p>Solución práctica para mantención y reparación rápida.</p>
          <strong>$19.990</strong>
          <button>Cotizar producto</button>
        </article>
      </div>
    </section>

    <section id="categorias" class="section categories">
      <div class="section-heading reveal">
        <span class="eyebrow">Categorías</span>
        <h2>Todo organizado para encontrar rápido lo que necesitas</h2>
      </div>

      <div class="category-grid">
        <span>🔧 Herramientas eléctricas</span>
        <span>🧱 Materiales de construcción</span>
        <span>🦺 Seguridad industrial</span>
        <span>💡 Iluminación</span>
        <span>🎨 Pinturas</span>
        <span>🚿 Gasfitería</span>
      </div>
    </section>

    <section class="section why">
      <div class="why-card reveal">
        <span class="eyebrow">Por qué elegirnos</span>
        <h2>Más que vender productos, ayudamos a resolver tu proyecto</h2>
        <p>
          En ${nombreNegocio} combinamos catálogo, atención personalizada y cotización rápida
          para que compres con seguridad y avances sin perder tiempo.
        </p>

        <div class="why-list">
          <div>✅ Atención comercial directa</div>
          <div>✅ Productos para hogar, obra y empresa</div>
          <div>✅ Apoyo para compras por volumen</div>
          <div>✅ Coordinación de despacho en ${ciudad}</div>
        </div>
      </div>
    </section>

    <section id="cotizacion" class="section quote-section">
      <div class="section-heading reveal">
        <span class="eyebrow">Cotización rápida</span>
        <h2>Cuéntanos qué necesitas y te orientamos</h2>
      </div>

      <form class="quote-form reveal" id="quoteForm">
        <div class="form-grid">
          <label>
            Nombre
            <input type="text" id="nombre" placeholder="Tu nombre">
          </label>

          <label>
            Teléfono
            <input type="tel" id="telefono" placeholder="+56 9 XXXX XXXX">
          </label>

          <label class="full">
            Producto o requerimiento
            <textarea id="requerimiento" placeholder="Ejemplo: necesito cotizar cemento, taladro y despacho en ${ciudad}"></textarea>
          </label>
        </div>

        <button type="submit" class="btn primary">Enviar solicitud</button>
        <p id="formMessage" class="form-message"></p>
      </form>
    </section>

    <section id="contacto" class="contact">
      <div>
        <span class="eyebrow">Contacto</span>
        <h2>¿Necesitas ayuda para tu compra?</h2>
        <p>Escríbenos y recibe orientación para encontrar los productos adecuados.</p>
      </div>

      <a class="btn primary" href="https://wa.me/56912345678?text=Hola,%20quiero%20cotizar%20en%20${encodeURIComponent(nombreNegocio)}" target="_blank">Hablar por WhatsApp</a>
    </section>
  </main>

  <a class="whatsapp-float" id="whatsappButton" href="https://wa.me/56912345678?text=Hola,%20quiero%20cotizar%20productos%20en%20${encodeURIComponent(nombreNegocio)}" target="_blank">💬</a>

  <footer class="footer">
    <p>© <span id="year"></span> ${nombreNegocio}. Ferretería y materiales en ${ciudad}.</p>
    <div>
      <a href="#beneficios">Beneficios</a>
      <a href="#catalogo">Catálogo</a>
      <a href="#cotizacion">Cotizar</a>
    </div>
  </footer>

  <script src="app.js"></script>
</body>
</html>`,
    style_css: `:root {
  --bg: #0f172a;
  --bg-soft: #111827;
  --primary: #f97316;
  --primary-dark: #ea580c;
  --secondary: #2563eb;
  --accent: #22c55e;
  --text: #f8fafc;
  --muted: #cbd5e1;
  --dark-text: #0f172a;
  --card: rgba(255, 255, 255, 0.94);
  --line: rgba(255, 255, 255, 0.15);
  --shadow: 0 24px 70px rgba(15, 23, 42, 0.25);
  --radius: 26px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: "Segoe UI", Inter, Arial, sans-serif;
  color: var(--dark-text);
  background: #f8fafc;
  line-height: 1.6;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
textarea {
  font: inherit;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(15, 23, 42, 0.86);
  backdrop-filter: blur(18px);
  border-bottom: 1px solid var(--line);
}

.nav {
  max-width: 1180px;
  margin: auto;
  padding: 18px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--text);
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 900;
  font-size: 24px;
}

.logo-icon {
  width: 42px;
  height: 42px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  box-shadow: 0 14px 35px rgba(249, 115, 22, 0.3);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 22px;
  font-weight: 700;
}

.nav-links a {
  color: #e2e8f0;
  transition: color 0.25s ease;
}

.nav-links a:hover {
  color: #ffffff;
}

.nav-cta {
  padding: 11px 16px;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: #ffffff !important;
  box-shadow: 0 14px 35px rgba(249, 115, 22, 0.25);
}

.menu-toggle {
  display: none;
  border: none;
  background: transparent;
  color: var(--text);
  font-size: 28px;
  cursor: pointer;
}

.hero {
  min-height: 650px;
  padding: 90px 22px;
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 42px;
  background:
    radial-gradient(circle at 10% 20%, rgba(249, 115, 22, 0.35), transparent 28%),
    radial-gradient(circle at 90% 10%, rgba(37, 99, 235, 0.32), transparent 30%),
    linear-gradient(135deg, #0f172a 0%, #1e293b 45%, #172554 100%);
  color: var(--text);
}

.hero-content,
.hero-panel {
  max-width: 600px;
  margin: auto;
}

.eyebrow {
  display: inline-flex;
  color: #fed7aa;
  background: rgba(249, 115, 22, 0.12);
  border: 1px solid rgba(249, 115, 22, 0.25);
  padding: 8px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 16px;
}

.hero h1 {
  font-size: clamp(38px, 6vw, 72px);
  line-height: 1.02;
  margin-bottom: 20px;
  letter-spacing: -0.05em;
}

.hero p {
  color: var(--muted);
  font-size: 18px;
  margin-bottom: 28px;
}

.hero-actions {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  min-height: 48px;
  padding: 13px 20px;
  border-radius: 16px;
  font-weight: 900;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
  border: none;
  cursor: pointer;
}

.btn:hover {
  transform: translateY(-3px);
}

.primary {
  background: linear-gradient(135deg, var(--primary), var(--primary-dark));
  color: #ffffff;
  box-shadow: 0 18px 45px rgba(249, 115, 22, 0.28);
}

.secondary {
  background: rgba(255, 255, 255, 0.08);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.18);
}

.trust-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.trust-row span {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  color: #e2e8f0;
  padding: 9px 12px;
  border-radius: 999px;
  font-size: 14px;
}

.hero-panel {
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 32px;
  padding: 24px;
  backdrop-filter: blur(20px);
  box-shadow: var(--shadow);
}

.panel-header {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.panel-header span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #f97316;
}

.hero-panel h3 {
  font-size: 24px;
  margin-bottom: 18px;
}

.quote-item,
.panel-total {
  display: flex;
  justify-content: space-between;
  gap: 14px;
  padding: 16px;
  border-radius: 18px;
  margin-bottom: 12px;
  background: rgba(255, 255, 255, 0.1);
}

.panel-total {
  background: linear-gradient(135deg, rgba(249, 115, 22, 0.35), rgba(37, 99, 235, 0.25));
  font-size: 18px;
}

.stats {
  max-width: 1180px;
  margin: -46px auto 0;
  padding: 0 22px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  position: relative;
  z-index: 3;
}

.stats article {
  background: var(--card);
  border-radius: 24px;
  padding: 22px;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
  gap: 5px;
  border: 1px solid rgba(15, 23, 42, 0.08);
}

.stats strong {
  font-size: 28px;
  color: var(--primary-dark);
}

.stats span {
  color: #475569;
  font-weight: 700;
}

.section {
  max-width: 1180px;
  margin: auto;
  padding: 90px 22px;
}

.alt {
  max-width: none;
  padding-left: max(22px, calc((100% - 1180px) / 2));
  padding-right: max(22px, calc((100% - 1180px) / 2));
  background:
    radial-gradient(circle at 90% 20%, rgba(249, 115, 22, 0.12), transparent 25%),
    linear-gradient(180deg, #fff7ed 0%, #ffffff 100%);
}

.section-heading {
  max-width: 720px;
  margin-bottom: 34px;
}

.section-heading h2 {
  font-size: clamp(30px, 4vw, 48px);
  line-height: 1.08;
  letter-spacing: -0.04em;
  margin-bottom: 14px;
}

.section-heading p {
  color: #64748b;
  font-size: 17px;
}

.benefit-grid,
.product-grid,
.category-grid {
  display: grid;
  gap: 20px;
}

.benefit-grid {
  grid-template-columns: repeat(4, 1fr);
}

.card,
.product-card,
.why-card,
.quote-form {
  background: var(--card);
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: var(--radius);
  padding: 24px;
  box-shadow: 0 22px 55px rgba(15, 23, 42, 0.1);
}

.card {
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.card:hover,
.product-card:hover {
  transform: translateY(-7px);
  box-shadow: 0 28px 70px rgba(15, 23, 42, 0.16);
}

.card-icon {
  font-size: 34px;
  margin-bottom: 12px;
  display: inline-block;
}

.card h3,
.product-card h3 {
  font-size: 20px;
  margin-bottom: 10px;
}

.card p,
.product-card p {
  color: #64748b;
}

.product-grid {
  grid-template-columns: repeat(3, 1fr);
}

.product-card {
  position: relative;
  overflow: hidden;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.product-card::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top right, rgba(249, 115, 22, 0.16), transparent 30%);
  pointer-events: none;
}

.product-visual {
  height: 120px;
  border-radius: 22px;
  display: grid;
  place-items: center;
  font-size: 48px;
  background:
    radial-gradient(circle at 30% 20%, rgba(249, 115, 22, 0.25), transparent 35%),
    linear-gradient(135deg, #f8fafc, #e0f2fe);
  margin-bottom: 16px;
}

.badge {
  display: inline-flex;
  padding: 7px 10px;
  border-radius: 999px;
  background: #ffedd5;
  color: #9a3412;
  font-size: 12px;
  font-weight: 900;
  margin-bottom: 12px;
}

.product-card strong {
  display: block;
  font-size: 22px;
  color: var(--primary-dark);
  margin: 14px 0;
}

.product-card button {
  width: 100%;
  padding: 12px;
  border-radius: 14px;
  background: #0f172a;
  color: #ffffff;
  border: none;
  cursor: pointer;
  font-weight: 900;
}

.category-grid {
  grid-template-columns: repeat(3, 1fr);
}

.category-grid span {
  padding: 18px;
  border-radius: 20px;
  background: linear-gradient(135deg, #ffffff, #f8fafc);
  border: 1px solid rgba(15, 23, 42, 0.08);
  font-weight: 900;
  box-shadow: 0 14px 35px rgba(15, 23, 42, 0.08);
}

.why {
  max-width: none;
  background:
    radial-gradient(circle at 10% 20%, rgba(37, 99, 235, 0.25), transparent 25%),
    linear-gradient(135deg, #0f172a, #172554);
  color: var(--text);
}

.why-card {
  max-width: 1000px;
  margin: auto;
  color: var(--text);
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.14);
}

.why-card h2 {
  font-size: clamp(32px, 5vw, 54px);
  line-height: 1.05;
  margin-bottom: 16px;
}

.why-card p {
  color: var(--muted);
  font-size: 17px;
}

.why-list {
  margin-top: 24px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.why-list div {
  padding: 16px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.08);
}

.quote-section {
  background: #ffffff;
}

.quote-form {
  max-width: 850px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 18px;
  margin-bottom: 18px;
}

label {
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-weight: 900;
}

.full {
  grid-column: 1 / -1;
}

input,
textarea {
  width: 100%;
  border: 1px solid #cbd5e1;
  border-radius: 16px;
  padding: 14px 15px;
  outline: none;
  background: #f8fafc;
}

textarea {
  min-height: 120px;
  resize: vertical;
}

input:focus,
textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 4px rgba(249, 115, 22, 0.12);
}

.form-message {
  margin-top: 12px;
  font-weight: 800;
}

.contact {
  margin: 40px auto;
  max-width: 1180px;
  border-radius: 32px;
  padding: 44px;
  color: var(--text);
  background:
    radial-gradient(circle at top right, rgba(249, 115, 22, 0.35), transparent 30%),
    linear-gradient(135deg, #111827, #0f172a);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
}

.contact h2 {
  font-size: clamp(28px, 4vw, 44px);
  margin-bottom: 10px;
}

.contact p {
  color: var(--muted);
}

.whatsapp-float {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 80;
  width: 62px;
  height: 62px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #ffffff;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  box-shadow: 0 20px 50px rgba(34, 197, 94, 0.38);
  font-size: 28px;
  animation: pulse 2s infinite;
}

.footer {
  background: #0f172a;
  color: var(--muted);
  padding: 28px 22px;
  display: flex;
  justify-content: space-between;
  gap: 18px;
  flex-wrap: wrap;
}

.footer div {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.65s ease, transform 0.65s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.08);
  }
}

@media (max-width: 980px) {
  .hero {
    grid-template-columns: 1fr;
  }

  .stats,
  .benefit-grid,
  .product-grid,
  .category-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .contact {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 720px) {
  .menu-toggle {
    display: block;
  }

  .nav-links {
    position: absolute;
    left: 18px;
    right: 18px;
    top: 76px;
    display: none;
    flex-direction: column;
    align-items: stretch;
    background: #0f172a;
    padding: 18px;
    border-radius: 20px;
    border: 1px solid var(--line);
  }

  .nav-links.open {
    display: flex;
  }

  .hero {
    padding: 70px 18px;
  }

  .stats,
  .benefit-grid,
  .product-grid,
  .category-grid,
  .form-grid,
  .why-list {
    grid-template-columns: 1fr;
  }

  .section {
    padding: 70px 18px;
  }
}`,
    app_js: `const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const quoteForm = document.getElementById("quoteForm");
const formMessage = document.getElementById("formMessage");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      if (navLinks) {
        navLinks.classList.remove("open");
      }
    }
  });
});

document.querySelectorAll(".product-card button").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".product-card");
    const productName = card?.querySelector("h3")?.textContent || "producto";
    const message = encodeURIComponent("Hola, quiero cotizar " + productName + " en ${nombreNegocio}.");
    window.open("https://wa.me/56912345678?text=" + message, "_blank");
  });
});

if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre")?.value.trim();
    const telefono = document.getElementById("telefono")?.value.trim();
    const requerimiento = document.getElementById("requerimiento")?.value.trim();

    if (!nombre || !telefono || !requerimiento) {
      formMessage.textContent = "Completa todos los campos para enviar tu solicitud.";
      formMessage.style.color = "#dc2626";
      return;
    }

    formMessage.textContent = "Solicitud preparada. Se abrirá WhatsApp para enviar tu cotización.";
    formMessage.style.color = "#16a34a";

    const mensaje = encodeURIComponent(
      "Hola, soy " + nombre + ". Mi teléfono es " + telefono + ". Quiero cotizar: " + requerimiento
    );

    setTimeout(() => {
      window.open("https://wa.me/56912345678?text=" + mensaje, "_blank");
    }, 700);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));`,
  };
}

function generarProyectoConPlantilla(promptUsuario) {
  if (esRubroFerreteria(promptUsuario)) {
    return generarPlantillaFerreteria(promptUsuario);
  }

  if (esRubroSoftware(promptUsuario)) {
    return generarPlantillaSoftware(promptUsuario);
  }

  return generarPlantillaSoftware(promptUsuario);
}

function esRubroSoftware(promptUsuario) {
  const prompt = String(promptUsuario || "").toLowerCase();

  return (
    prompt.includes("software") ||
    prompt.includes("sistema") ||
    prompt.includes("inventario") ||
    prompt.includes("smartpyme") ||
    prompt.includes("saas") ||
    prompt.includes("crm") ||
    prompt.includes("erp") ||
    prompt.includes("tecnolog") ||
    prompt.includes("automatización") ||
    prompt.includes("automatizacion") ||
    prompt.includes("dashboard")
  );
}

function generarPlantillaSoftware(promptUsuario) {
  const nombreNegocio = obtenerNombreNegocio(promptUsuario);
  const ciudad = obtenerCiudad(promptUsuario);

  return {
    nombreProyecto: `${nombreNegocio} Software Landing Page`,
    index_html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${nombreNegocio} | Software de gestión para pymes</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="site-header">
    <nav class="nav">
      <a href="#" class="logo">
        <span class="logo-icon">⚡</span>
        <span>${nombreNegocio}</span>
      </a>

      <button class="menu-toggle" id="menuToggle" aria-label="Abrir menú">☰</button>

      <div class="nav-links" id="navLinks">
        <a href="#soluciones">Soluciones</a>
        <a href="#modulos">Módulos</a>
        <a href="#beneficios">Beneficios</a>
        <a href="#planes">Planes</a>
        <a href="#contacto">Contacto</a>
        <a class="nav-cta" href="https://wa.me/56912345678?text=Hola,%20quiero%20cotizar%20un%20sistema%20en%20${encodeURIComponent(nombreNegocio)}" target="_blank">Cotizar demo</a>
      </div>
    </nav>
  </header>

  <main>
    <section class="hero">
      <div class="hero-content reveal">
        <span class="eyebrow">Software de gestión para pymes</span>
        <h1>Digitaliza tu negocio con un sistema simple, moderno y online</h1>
        <p>
          ${nombreNegocio} ayuda a pequeñas y medianas empresas a controlar inventario,
          ventas, clientes, reportes e indicadores desde una plataforma web profesional.
        </p>

        <div class="hero-actions">
          <a class="btn primary" href="#contacto">Solicitar demo</a>
          <a class="btn secondary" href="#modulos">Ver módulos</a>
        </div>

        <div class="trust-row">
          <span>✅ Acceso online</span>
          <span>📊 Reportes en tiempo real</span>
          <span>🔐 Roles de usuario</span>
        </div>
      </div>

      <div class="dashboard-card reveal">
        <div class="dashboard-top">
          <span></span>
          <span></span>
          <span></span>
        </div>

        <h3>Panel SmartPyme</h3>

        <div class="metric-grid">
          <article>
            <small>Productos</small>
            <strong>1.248</strong>
            <span>+18% este mes</span>
          </article>

          <article>
            <small>Ventas</small>
            <strong>$4.850.000</strong>
            <span>Resumen mensual</span>
          </article>

          <article>
            <small>Stock crítico</small>
            <strong>12</strong>
            <span>Requieren revisión</span>
          </article>

          <article>
            <small>Clientes</small>
            <strong>386</strong>
            <span>Base activa</span>
          </article>
        </div>

        <div class="chart-box">
          <div style="height: 45%"></div>
          <div style="height: 70%"></div>
          <div style="height: 52%"></div>
          <div style="height: 88%"></div>
          <div style="height: 62%"></div>
          <div style="height: 78%"></div>
        </div>
      </div>
    </section>

    <section class="stats">
      <article>
        <strong>24/7</strong>
        <span>Acceso desde navegador</span>
      </article>
      <article>
        <strong>100%</strong>
        <span>Adaptado a pymes</span>
      </article>
      <article>
        <strong>+6</strong>
        <span>Módulos disponibles</span>
      </article>
      <article>
        <strong>CL</strong>
        <span>Soporte remoto en Chile</span>
      </article>
    </section>

    <section id="soluciones" class="section">
      <div class="section-heading reveal">
        <span class="eyebrow">Soluciones</span>
        <h2>Una plataforma pensada para ordenar y hacer crecer tu negocio</h2>
        <p>
          Controla información clave sin depender de planillas desordenadas, registros manuales
          o sistemas difíciles de usar.
        </p>
      </div>

      <div class="solution-grid">
        <article class="card reveal">
          <span class="card-icon">📦</span>
          <h3>Control de inventario</h3>
          <p>Administra productos, stock, entradas, salidas y alertas de stock crítico.</p>
        </article>

        <article class="card reveal">
          <span class="card-icon">👥</span>
          <h3>Gestión de clientes</h3>
          <p>Organiza datos de clientes, historial de atención y oportunidades comerciales.</p>
        </article>

        <article class="card reveal">
          <span class="card-icon">📊</span>
          <h3>Reportes e indicadores</h3>
          <p>Visualiza información relevante para tomar mejores decisiones.</p>
        </article>

        <article class="card reveal">
          <span class="card-icon">🔐</span>
          <h3>Usuarios y permisos</h3>
          <p>Define roles para administrador, operador y usuario de consulta.</p>
        </article>
      </div>
    </section>

    <section id="modulos" class="section alt">
      <div class="section-heading reveal">
        <span class="eyebrow">Módulos</span>
        <h2>Todo lo necesario para gestionar tu pyme en una sola plataforma</h2>
      </div>

      <div class="module-grid">
        <article class="module-card reveal">
          <div class="module-icon">🏪</div>
          <span class="badge">Gestión</span>
          <h3>Productos y categorías</h3>
          <p>Registra productos, SKU, precios, categorías, stock mínimo y disponibilidad.</p>
        </article>

        <article class="module-card reveal">
          <div class="module-icon">🔁</div>
          <span class="badge">Operación</span>
          <h3>Movimientos de stock</h3>
          <p>Controla entradas y salidas para mantener actualizado el inventario.</p>
        </article>

        <article class="module-card reveal">
          <div class="module-icon">📉</div>
          <span class="badge">Alertas</span>
          <h3>Stock crítico</h3>
          <p>Detecta productos con bajo stock antes de perder ventas o atrasar pedidos.</p>
        </article>

        <article class="module-card reveal">
          <div class="module-icon">💼</div>
          <span class="badge">CRM</span>
          <h3>Clientes y seguimiento</h3>
          <p>Centraliza contactos, empresas, teléfonos, correos y estado comercial.</p>
        </article>

        <article class="module-card reveal">
          <div class="module-icon">📈</div>
          <span class="badge">BI</span>
          <h3>Dashboard ejecutivo</h3>
          <p>Consulta métricas, gráficos y resúmenes claros para la administración.</p>
        </article>

        <article class="module-card reveal">
          <div class="module-icon">🧾</div>
          <span class="badge">Reportes</span>
          <h3>Informes descargables</h3>
          <p>Genera reportes para revisión interna, compras, ventas y control operativo.</p>
        </article>
      </div>
    </section>

    <section id="beneficios" class="section benefits-dark">
      <div class="benefits-content reveal">
        <span class="eyebrow">Beneficios</span>
        <h2>Menos desorden, más control y mejores decisiones</h2>
        <p>
          ${nombreNegocio} permite ordenar procesos internos, mejorar la atención al cliente
          y tener visibilidad real del negocio desde cualquier lugar.
        </p>

        <div class="benefit-list">
          <div>✅ Información centralizada</div>
          <div>✅ Menos errores manuales</div>
          <div>✅ Acceso desde computador, tablet o celular</div>
          <div>✅ Sistema adaptable al crecimiento de tu empresa</div>
        </div>
      </div>
    </section>

    <section id="planes" class="section">
      <div class="section-heading reveal">
        <span class="eyebrow">Planes</span>
        <h2>Comienza con una solución adaptada a tu negocio</h2>
        <p>Los valores pueden ajustarse según módulos, cantidad de usuarios y requerimientos.</p>
      </div>

      <div class="pricing-grid">
        <article class="price-card reveal">
          <span class="badge">Inicial</span>
          <h3>Plan Básico</h3>
          <strong>Desde $39.990</strong>
          <p>Ideal para negocios pequeños que necesitan ordenar productos y stock.</p>
          <a href="#contacto">Cotizar</a>
        </article>

        <article class="price-card featured reveal">
          <span class="badge">Recomendado</span>
          <h3>Plan Pyme</h3>
          <strong>Desde $89.990</strong>
          <p>Incluye inventario, clientes, reportes, roles y dashboard de control.</p>
          <a href="#contacto">Solicitar demo</a>
        </article>

        <article class="price-card reveal">
          <span class="badge">Avanzado</span>
          <h3>Plan Empresa</h3>
          <strong>A cotizar</strong>
          <p>Para empresas que requieren personalización, soporte y módulos adicionales.</p>
          <a href="#contacto">Hablar con asesor</a>
        </article>
      </div>
    </section>

    <section id="contacto" class="section contact-section">
      <div class="contact-card reveal">
        <div>
          <span class="eyebrow">Contacto</span>
          <h2>Solicita una demo de ${nombreNegocio}</h2>
          <p>
            Cuéntanos qué necesita tu empresa y te orientamos con una solución tecnológica
            simple, profesional y escalable.
          </p>
        </div>

        <form id="quoteForm" class="quote-form">
          <label>
            Nombre
            <input type="text" id="nombre" placeholder="Tu nombre">
          </label>

          <label>
            Teléfono
            <input type="tel" id="telefono" placeholder="+56 9 XXXX XXXX">
          </label>

          <label>
            Requerimiento
            <textarea id="requerimiento" placeholder="Ejemplo: necesito un sistema de inventario para mi pyme"></textarea>
          </label>

          <button class="btn primary" type="submit">Enviar solicitud</button>
          <p id="formMessage" class="form-message"></p>
        </form>
      </div>
    </section>
  </main>

  <a class="whatsapp-float" href="https://wa.me/56912345678?text=Hola,%20quiero%20cotizar%20un%20sistema%20en%20${encodeURIComponent(nombreNegocio)}" target="_blank">💬</a>

  <footer class="footer">
    <p>© <span id="year"></span> ${nombreNegocio}. Software de gestión para pymes en ${ciudad}.</p>
    <div>
      <a href="#soluciones">Soluciones</a>
      <a href="#modulos">Módulos</a>
      <a href="#contacto">Contacto</a>
    </div>
  </footer>

  <script src="app.js"></script>
</body>
</html>`,

    style_css: `:root {
  --bg: #050816;
  --panel: #0f172a;
  --primary: #38bdf8;
  --primary-dark: #0284c7;
  --secondary: #7c3aed;
  --accent: #22c55e;
  --text: #f8fafc;
  --muted: #cbd5e1;
  --dark-text: #0f172a;
  --card: rgba(255, 255, 255, 0.94);
  --line: rgba(255, 255, 255, 0.14);
  --shadow: 0 24px 70px rgba(15, 23, 42, 0.25);
  --radius: 28px;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: "Segoe UI", Inter, Arial, sans-serif;
  background: #f8fafc;
  color: var(--dark-text);
  line-height: 1.6;
}

a {
  text-decoration: none;
  color: inherit;
}

button,
input,
textarea {
  font: inherit;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(5, 8, 22, 0.88);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(18px);
}

.nav {
  max-width: 1180px;
  margin: auto;
  padding: 18px 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: var(--text);
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 24px;
  font-weight: 900;
}

.logo-icon {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border-radius: 16px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  box-shadow: 0 18px 40px rgba(56, 189, 248, 0.28);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 22px;
  font-weight: 800;
  color: #e2e8f0;
}

.nav-cta {
  padding: 12px 18px;
  border-radius: 999px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: #ffffff;
  box-shadow: 0 16px 45px rgba(124, 58, 237, 0.28);
}

.menu-toggle {
  display: none;
  border: none;
  background: transparent;
  color: var(--text);
  font-size: 28px;
  cursor: pointer;
}

.hero {
  min-height: 690px;
  padding: 92px 22px;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 46px;
  align-items: center;
  color: var(--text);
  background:
    radial-gradient(circle at 15% 20%, rgba(56, 189, 248, 0.25), transparent 30%),
    radial-gradient(circle at 85% 15%, rgba(124, 58, 237, 0.28), transparent 34%),
    linear-gradient(135deg, #050816 0%, #0f172a 50%, #1e1b4b 100%);
}

.hero-content,
.dashboard-card {
  max-width: 610px;
  margin: auto;
}

.eyebrow {
  display: inline-flex;
  padding: 8px 12px;
  border-radius: 999px;
  color: #bae6fd;
  border: 1px solid rgba(56, 189, 248, 0.26);
  background: rgba(56, 189, 248, 0.12);
  font-size: 12px;
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  margin-bottom: 18px;
}

.hero h1 {
  font-size: clamp(38px, 6vw, 72px);
  line-height: 1.02;
  letter-spacing: -0.05em;
  margin-bottom: 20px;
}

.hero p {
  color: var(--muted);
  font-size: 18px;
  margin-bottom: 28px;
}

.hero-actions,
.trust-row {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
}

.hero-actions {
  margin-bottom: 24px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  padding: 13px 20px;
  border-radius: 16px;
  border: none;
  font-weight: 900;
  cursor: pointer;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.btn:hover {
  transform: translateY(-3px);
}

.primary {
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  color: #ffffff;
  box-shadow: 0 18px 45px rgba(56, 189, 248, 0.25);
}

.secondary {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.18);
}

.trust-row span {
  padding: 9px 12px;
  border-radius: 999px;
  color: #e2e8f0;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.14);
  font-size: 14px;
}

.dashboard-card {
  background: rgba(255, 255, 255, 0.09);
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 34px;
  padding: 26px;
  backdrop-filter: blur(22px);
  box-shadow: var(--shadow);
}

.dashboard-top {
  display: flex;
  gap: 8px;
  margin-bottom: 20px;
}

.dashboard-top span {
  width: 12px;
  height: 12px;
  background: var(--primary);
  border-radius: 50%;
}

.dashboard-card h3 {
  font-size: 24px;
  margin-bottom: 20px;
}

.metric-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.metric-grid article {
  padding: 16px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.1);
}

.metric-grid small {
  color: var(--muted);
}

.metric-grid strong {
  display: block;
  font-size: 25px;
  margin: 4px 0;
}

.metric-grid span {
  color: #bae6fd;
  font-size: 13px;
}

.chart-box {
  height: 140px;
  margin-top: 18px;
  padding: 18px;
  display: flex;
  align-items: end;
  gap: 12px;
  border-radius: 22px;
  background: rgba(255, 255, 255, 0.08);
}

.chart-box div {
  flex: 1;
  border-radius: 999px 999px 8px 8px;
  background: linear-gradient(180deg, var(--primary), var(--secondary));
}

.stats {
  max-width: 1180px;
  margin: -46px auto 0;
  padding: 0 22px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 18px;
  position: relative;
  z-index: 4;
}

.stats article,
.card,
.module-card,
.price-card,
.quote-form {
  background: var(--card);
  border: 1px solid rgba(15, 23, 42, 0.08);
  border-radius: var(--radius);
  padding: 24px;
  box-shadow: 0 22px 55px rgba(15, 23, 42, 0.1);
}

.stats strong {
  font-size: 28px;
  color: var(--secondary);
}

.stats span {
  display: block;
  color: #64748b;
  font-weight: 800;
}

.section {
  max-width: 1180px;
  margin: auto;
  padding: 90px 22px;
}

.alt {
  max-width: none;
  padding-left: max(22px, calc((100% - 1180px) / 2));
  padding-right: max(22px, calc((100% - 1180px) / 2));
  background:
    radial-gradient(circle at 90% 20%, rgba(56, 189, 248, 0.12), transparent 25%),
    linear-gradient(180deg, #eef2ff 0%, #ffffff 100%);
}

.section-heading {
  max-width: 760px;
  margin-bottom: 34px;
}

.section-heading h2 {
  font-size: clamp(30px, 4vw, 50px);
  line-height: 1.08;
  letter-spacing: -0.04em;
  margin-bottom: 14px;
}

.section-heading p {
  color: #64748b;
  font-size: 17px;
}

.solution-grid,
.module-grid,
.pricing-grid {
  display: grid;
  gap: 20px;
}

.solution-grid {
  grid-template-columns: repeat(4, 1fr);
}

.module-grid {
  grid-template-columns: repeat(3, 1fr);
}

.pricing-grid {
  grid-template-columns: repeat(3, 1fr);
}

.card,
.module-card,
.price-card {
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.card:hover,
.module-card:hover,
.price-card:hover {
  transform: translateY(-7px);
  box-shadow: 0 28px 70px rgba(15, 23, 42, 0.16);
}

.card-icon,
.module-icon {
  display: inline-block;
  font-size: 36px;
  margin-bottom: 12px;
}

.card h3,
.module-card h3,
.price-card h3 {
  font-size: 20px;
  margin-bottom: 10px;
}

.card p,
.module-card p,
.price-card p {
  color: #64748b;
}

.badge {
  display: inline-flex;
  padding: 7px 10px;
  border-radius: 999px;
  background: #e0f2fe;
  color: #075985;
  font-size: 12px;
  font-weight: 900;
  margin-bottom: 12px;
}

.module-icon {
  width: 74px;
  height: 74px;
  display: grid;
  place-items: center;
  border-radius: 24px;
  background: linear-gradient(135deg, #e0f2fe, #ede9fe);
}

.benefits-dark {
  max-width: none;
  background:
    radial-gradient(circle at 10% 20%, rgba(56, 189, 248, 0.25), transparent 25%),
    linear-gradient(135deg, #050816, #1e1b4b);
  color: var(--text);
}

.benefits-content {
  max-width: 980px;
  margin: auto;
}

.benefits-content h2 {
  font-size: clamp(32px, 5vw, 56px);
  line-height: 1.06;
  margin-bottom: 16px;
}

.benefits-content p {
  color: var(--muted);
  font-size: 18px;
}

.benefit-list {
  margin-top: 26px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 14px;
}

.benefit-list div {
  padding: 16px;
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.08);
}

.price-card strong {
  display: block;
  color: var(--secondary);
  font-size: 30px;
  margin: 12px 0;
}

.price-card a {
  display: inline-flex;
  margin-top: 18px;
  padding: 12px 16px;
  border-radius: 14px;
  background: #0f172a;
  color: #ffffff;
  font-weight: 900;
}

.featured {
  border: 2px solid rgba(124, 58, 237, 0.35);
  transform: scale(1.02);
}

.contact-section {
  max-width: none;
  background: #ffffff;
}

.contact-card {
  max-width: 1180px;
  margin: auto;
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: 34px;
  align-items: start;
  padding: 40px;
  border-radius: 34px;
  color: var(--text);
  background:
    radial-gradient(circle at 80% 20%, rgba(56, 189, 248, 0.3), transparent 30%),
    linear-gradient(135deg, #0f172a, #1e1b4b);
}

.contact-card h2 {
  font-size: clamp(30px, 4vw, 48px);
  line-height: 1.08;
  margin-bottom: 14px;
}

.contact-card p {
  color: var(--muted);
}

.quote-form {
  display: grid;
  gap: 16px;
}

label {
  display: grid;
  gap: 8px;
  color: var(--dark-text);
  font-weight: 900;
}

input,
textarea {
  width: 100%;
  padding: 14px 15px;
  border-radius: 16px;
  border: 1px solid #cbd5e1;
  outline: none;
  background: #f8fafc;
}

textarea {
  min-height: 120px;
  resize: vertical;
}

input:focus,
textarea:focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 4px rgba(56, 189, 248, 0.13);
}

.form-message {
  font-weight: 900;
}

.whatsapp-float {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 80;
  width: 62px;
  height: 62px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  color: #ffffff;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  box-shadow: 0 20px 50px rgba(34, 197, 94, 0.38);
  font-size: 28px;
  animation: pulse 2s infinite;
}

.footer {
  background: #050816;
  color: var(--muted);
  padding: 28px 22px;
  display: flex;
  justify-content: space-between;
  gap: 18px;
  flex-wrap: wrap;
}

.footer div {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.reveal {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.65s ease, transform 0.65s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }

  50% {
    transform: scale(1.08);
  }
}

@media (max-width: 980px) {
  .hero,
  .contact-card {
    grid-template-columns: 1fr;
  }

  .stats,
  .solution-grid,
  .module-grid,
  .pricing-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 720px) {
  .menu-toggle {
    display: block;
  }

  .nav-links {
    position: absolute;
    left: 18px;
    right: 18px;
    top: 76px;
    display: none;
    flex-direction: column;
    align-items: stretch;
    background: #050816;
    padding: 18px;
    border-radius: 20px;
    border: 1px solid var(--line);
  }

  .nav-links.open {
    display: flex;
  }

  .hero {
    padding: 70px 18px;
  }

  .stats,
  .solution-grid,
  .module-grid,
  .pricing-grid,
  .benefit-list {
    grid-template-columns: 1fr;
  }

  .section {
    padding: 70px 18px;
  }

  .contact-card {
    padding: 26px;
  }
}`,

    app_js: `const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const quoteForm = document.getElementById("quoteForm");
const formMessage = document.getElementById("formMessage");
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });

      if (navLinks) {
        navLinks.classList.remove("open");
      }
    }
  });
});

if (quoteForm) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre")?.value.trim();
    const telefono = document.getElementById("telefono")?.value.trim();
    const requerimiento = document.getElementById("requerimiento")?.value.trim();

    if (!nombre || !telefono || !requerimiento) {
      formMessage.textContent = "Completa todos los campos para enviar tu solicitud.";
      formMessage.style.color = "#dc2626";
      return;
    }

    formMessage.textContent = "Solicitud preparada. Se abrirá WhatsApp para enviar tu requerimiento.";
    formMessage.style.color = "#16a34a";

    const mensaje = encodeURIComponent(
      "Hola, soy " + nombre + ". Mi teléfono es " + telefono + ". Necesito información sobre: " + requerimiento
    );

    setTimeout(() => {
      window.open("https://wa.me/56912345678?text=" + mensaje, "_blank");
    }, 700);
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));`,
  };
}

function generarProyectoConPlantilla(promptUsuario) {
  if (esRubroFerreteria(promptUsuario)) {
    return generarPlantillaFerreteria(promptUsuario);
  }

  if (esRubroSoftware(promptUsuario)) {
    return generarPlantillaSoftware(promptUsuario);
  }

  return generarPlantillaSoftware(promptUsuario);
}

app.get("/api/estado", (req, res) => {
  res.json({
    mensaje: "SmartPyme Studio IA funcionando correctamente",
    estado: "online",
    proveedorIA: "OpenAI",
    modelo: OPENAI_MODEL,
    apiKeyConfigurada: Boolean(process.env.OPENAI_API_KEY),
    baseLocalActiva: true,
    modoAhorroCreditos: true,
    generadorERPLocal: true,
    endpointsBaseLocal: [
      "/api/base-local",
      "/api/base-local/buscar?q=landing%20inventario",
      "/api/base-local/contexto?prompt=Crea%20una%20landing%20para%20software%20de%20inventario",
    ],
  });
});

app.post("/api/generar", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        error: "Debes escribir una instrucción para generar la propuesta.",
      });
    }

    const esCompleja = solicitudEsCompleja(prompt);
    const contextoLocal = obtenerContextoLocal(prompt);

    if (!esCompleja) {
      console.log("Generando propuesta con base local, sin usar OpenAI...");

      const resultado = generarPropuestaLocal(prompt);

      return res.json({
        resultado,
        motor: "base_local",
        usoOpenAI: false,
        contextoLocal,
      });
    }

    console.log("Solicitud compleja. Generando propuesta con OpenAI...");
    const resultado = await generarTextoConOpenAI(
      crearPromptEnriquecidoLocal(prompt)
    );

    res.json({
      resultado,
      motor: "openai",
      usoOpenAI: true,
      contextoLocal,
    });
  } catch (error) {
    return manejarError(error, res, "No se pudo generar la propuesta con OpenAI.");
  }
});

app.post("/api/crear-proyecto", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || !prompt.trim()) {
      return res.status(400).json({
        error: "Debes escribir una instrucción para crear el proyecto.",
      });
    }

    const esCompleja = solicitudEsCompleja(prompt);
    const contextoLocal = obtenerContextoLocal(prompt);

    let payload;

    if (esSolicitudERP(prompt)) {
      console.log("Solicitud ERP detectada. Creando aplicación ERP local, sin usar OpenAI...");
      payload = generarERPConLocalStorage(prompt, contextoLocal);
    } else if (!esCompleja) {
      console.log("Creando proyecto con base local, sin usar OpenAI...");

      const promptEnriquecido = crearPromptEnriquecidoLocal(prompt);
      payload = generarProyectoConPlantilla(promptEnriquecido);
    } else {
      console.log("Solicitud compleja detectada. Se intentará usar OpenAI solo si es necesario...");

      try {
        payload = await generarProyectoAvanzadoConOpenAI(prompt, contextoLocal);
      } catch (error) {
        console.log("OpenAI falló o no está disponible. Se usará plantilla local como respaldo.");
        const promptEnriquecido = crearPromptEnriquecidoLocal(prompt);
        payload = generarProyectoConPlantilla(promptEnriquecido);
      }
    }

    const baseNombre = slugify(payload.nombreProyecto || "proyecto-smartpyme");
    const nombreProyecto = `${baseNombre}-${Date.now()}`;
    const projectDir = path.join(PROJECTS_ROOT, nombreProyecto);

    fs.mkdirSync(projectDir, { recursive: true });

    const archivos = Array.isArray(payload.archivos)
      ? payload.archivos
      : [
          {
            path: "index.html",
            content: payload.index_html,
          },
          {
            path: "style.css",
            content: payload.style_css,
          },
          {
            path: "app.js",
            content: payload.app_js,
          },
        ];

    const archivosCreados = [];

    for (const archivo of archivos) {
      if (!archivo.content || typeof archivo.content !== "string") {
        continue;
      }

      const filePath = resolveProjectFilePath(projectDir, archivo.path);
      fs.writeFileSync(filePath, archivo.content, "utf8");
      archivosCreados.push(archivo.path);
    }

    if (!archivosCreados.includes("index.html")) {
      throw new Error("No se creó index.html.");
    }

    const urlPreview = `http://localhost:${PORT}/proyectos/${encodeURIComponent(nombreProyecto)}/index.html`;

    console.log("Proyecto creado correctamente:", nombreProyecto);
    console.log("Vista previa:", urlPreview);

    res.json({
      exito: true,
      nombreProyecto,
      carpeta: nombreProyecto,
      archivosCreados,
      urlPreview,
      mensaje: "Proyecto creado exitosamente. Primero se consultó la base local y solo se usó OpenAI si la solicitud era compleja.",
    });
  } catch (error) {
    return manejarError(error, res, "No se pudo crear el proyecto.");
  }
});

app.listen(PORT, () => {
  console.log(`SmartPyme Studio IA activo en http://localhost:${PORT}`);
});