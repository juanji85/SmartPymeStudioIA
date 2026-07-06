// Plantillas básicas de componentes React
export const plantillasReactComponentes = {
  "DashboardCard.jsx": "export function DashboardCard({ titulo, valor, descripcion }) {\n  return (\n    <div className=\"dashboard-card\">\n      <p className=\"dashboard-card__title\">{titulo}</p>\n      <h3>{valor}</h3>\n      <span>{descripcion}</span>\n    </div>\n  );\n}",
  "DataTable.jsx": "export function DataTable({ columnas = [], filas = [] }) {\n  return (\n    <div className=\"table-wrapper\">\n      <table>\n        <thead>\n          <tr>{columnas.map((c) => <th key={c.key}>{c.label}</th>)}</tr>\n        </thead>\n        <tbody>\n          {filas.map((fila, i) => (\n            <tr key={i}>\n              {columnas.map((c) => <td key={c.key}>{fila[c.key]}</td>)}\n            </tr>\n          ))}\n        </tbody>\n      </table>\n    </div>\n  );\n}",
  "FormField.jsx": "export function FormField({ label, name, value, onChange, type = \"text\", required = false }) {\n  return (\n    <label className=\"form-field\">\n      <span>{label}</span>\n      <input name={name} value={value} onChange={onChange} type={type} required={required} />\n    </label>\n  );\n}"
};
