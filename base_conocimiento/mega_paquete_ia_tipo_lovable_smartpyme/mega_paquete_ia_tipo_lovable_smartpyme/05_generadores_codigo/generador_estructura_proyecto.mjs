export function generarEstructuraProyecto(nombreProyecto = "smartpyme-app") {
  return {
    nombreProyecto,
    carpetas: [
      "src",
      "src/components",
      "src/pages",
      "src/layouts",
      "src/services",
      "src/utils",
      "src/data",
      "src/hooks",
      "src/styles",
      "server",
      "server/controllers",
      "server/routes",
      "server/models",
      "server/services",
      "server/middlewares",
      "database",
      "docs"
    ],
    archivos: [
      "README.md",
      "package.json",
      "src/main.jsx",
      "src/App.jsx",
      "src/styles/global.css",
      "server/index.js",
      "database/schema.sql",
      "docs/manual_usuario.md"
    ]
  };
}
