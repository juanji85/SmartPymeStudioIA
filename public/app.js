const promptInput = document.getElementById("promptInput");
const proposalButton = document.getElementById("proposalButton");
const createProjectButton = document.getElementById("createProjectButton");
const resultOutput = document.getElementById("resultOutput");
const resultStatus = document.getElementById("resultStatus");
const previewContainer = document.getElementById("previewContainer");

function limpiarVistaPrevia() {
  if (!previewContainer) return;
  previewContainer.innerHTML = "";
  previewContainer.style.display = "none";
}

function mostrarVistaPrevia(urlPreview) {
  if (!previewContainer || !urlPreview) return;

  previewContainer.innerHTML = "";

  const link = document.createElement("a");
  link.href = urlPreview;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Abrir proyecto generado";

  previewContainer.appendChild(link);
  previewContainer.style.display = "block";
}

function setLoading(isLoading, activeButton, loadingText) {
  proposalButton.disabled = isLoading;
  createProjectButton.disabled = isLoading;

  if (isLoading) {
    activeButton.textContent = loadingText;
    return;
  }

  proposalButton.textContent = "Generar propuesta";
  createProjectButton.textContent = "Crear proyecto real";
}

function validarPrompt() {
  const prompt = promptInput.value.trim();

  if (!prompt) {
    resultStatus.textContent = "Falta instrucción";
    resultOutput.textContent = "Debes escribir qué página, app o sistema quieres crear.";
    limpiarVistaPrevia();
    return null;
  }

  return prompt;
}

async function leerRespuesta(response) {
  const contentType = response.headers.get("content-type") || "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();

  return {
    error: text || "El servidor no devolvió una respuesta válida.",
  };
}

proposalButton.addEventListener("click", async () => {
  const prompt = validarPrompt();
  if (!prompt) return;

  setLoading(true, proposalButton, "Generando propuesta...");
  resultStatus.textContent = "Generando propuesta con OpenAI...";
  resultOutput.textContent =
    "SmartPyme Studio IA está preparando una propuesta profesional.\n\nEsto puede tardar algunos segundos. Por favor espera...";
  limpiarVistaPrevia();

  let seconds = 0;
  const progressInterval = setInterval(() => {
    seconds++;
    resultStatus.textContent = `Generando propuesta con OpenAI... ${seconds}s`;
  }, 1000);

  try {
    const response = await fetch("/api/generar", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await leerRespuesta(response);

    if (!response.ok) {
      resultStatus.textContent = "Error al generar propuesta";
      resultOutput.textContent = data.error || "Ocurrió un error al generar la propuesta.";
      limpiarVistaPrevia();
      return;
    }

    resultStatus.textContent = "Propuesta generada";
    resultOutput.textContent = data.resultado || "La IA no entregó una propuesta.";
    limpiarVistaPrevia();
  } catch (error) {
    resultStatus.textContent = "Error de conexión";
    resultOutput.textContent =
      "No se pudo conectar con el servidor local para generar la propuesta.\n\n" +
      "Revisa que server.js esté encendido y que OpenAI esté configurado correctamente.\n\n" +
      `Detalle técnico:\n${error.message}`;
    limpiarVistaPrevia();
    console.error("Error:", error);
  } finally {
    clearInterval(progressInterval);
    setLoading(false, proposalButton);
  }
});

createProjectButton.addEventListener("click", async () => {
  const prompt = validarPrompt();
  if (!prompt) return;

  setLoading(true, createProjectButton, "Creando proyecto...");
  resultStatus.textContent = "Creando proyecto real con OpenAI...";
  resultOutput.textContent =
    "SmartPyme Studio IA está creando archivos reales del proyecto.\n\nEsto puede tardar algunos segundos. Por favor espera...";
  limpiarVistaPrevia();

  let seconds = 0;
  const progressInterval = setInterval(() => {
    seconds++;
    resultStatus.textContent = `Creando proyecto real con OpenAI... ${seconds}s`;
  }, 1000);

  try {
    const response = await fetch("/api/crear-proyecto", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    const data = await leerRespuesta(response);

    if (!response.ok) {
      resultStatus.textContent = "Error al crear proyecto";
      resultOutput.textContent = data.error || "Ocurrió un error al crear el proyecto real.";
      limpiarVistaPrevia();
      return;
    }

    const archivos = Array.isArray(data.archivosCreados) && data.archivosCreados.length
      ? data.archivosCreados.join(", ")
      : "No informado";

    resultStatus.textContent = "Proyecto real creado";
    resultOutput.textContent =
      `Proyecto creado exitosamente\n\n` +
      `Nombre del proyecto:\n${data.nombreProyecto || "No informado"}\n\n` +
      `Carpeta creada:\n${data.carpeta || "No informada"}\n\n` +
      `Archivos creados:\n${archivos}\n\n` +
      `URL de vista previa:\n${data.urlPreview || "No disponible"}\n\n` +
      `Mensaje:\n${data.mensaje || "Proyecto creado correctamente."}`;

    mostrarVistaPrevia(data.urlPreview);
  } catch (error) {
    resultStatus.textContent = "Error de conexión";
    resultOutput.textContent =
      "No se pudo conectar con el servidor local para crear el proyecto real.\n\n" +
      "Revisa que server.js esté encendido y que OpenAI esté configurado correctamente.\n\n" +
      `Detalle técnico:\n${error.message}`;
    limpiarVistaPrevia();
    console.error("Error:", error);
  } finally {
    clearInterval(progressInterval);
    setLoading(false, createProjectButton);
  }
});