// Plantillas HTML CSS JS
export const plantillasHtmlCssJs = {
  "index.html": "<!doctype html>\n<html lang=\"es\">\n<head>\n  <meta charset=\"UTF-8\" />\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n  <title>SmartPyme App</title>\n  <link rel=\"stylesheet\" href=\"./styles.css\" />\n</head>\n<body>\n  <div id=\"app\"></div>\n  <script src=\"./app.js\" type=\"module\"></script>\n</body>\n</html>",
  "styles.css": ":root {\n  --primary: #0A1831;\n  --accent: #00C3FF;\n  --success: #26C485;\n  --danger: #EF4C4C;\n  --bg: #F4F8FF;\n  --card: #FFFFFF;\n}\n\nbody {\n  margin: 0;\n  font-family: Arial, sans-serif;\n  background: var(--bg);\n  color: #172033;\n}\n\n.card {\n  background: var(--card);\n  border-radius: 18px;\n  padding: 20px;\n  box-shadow: 0 10px 30px rgba(10, 24, 49, 0.08);\n}",
  "app.js": "const app = document.querySelector(\"#app\");\n\napp.innerHTML = `\n  <main class=\"card\">\n    <h1>SmartPyme App</h1>\n    <p>Sistema inicial listo para personalizar.</p>\n  </main>\n`;"
};
