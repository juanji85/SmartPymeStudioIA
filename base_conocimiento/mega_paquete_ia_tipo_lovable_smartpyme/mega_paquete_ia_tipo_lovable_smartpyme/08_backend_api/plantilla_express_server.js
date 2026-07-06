export const plantillaExpressServer = `
import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, mensaje: "Servidor funcionando correctamente" });
});

app.listen(3000, () => {
  console.log("Servidor iniciado en http://localhost:3000");
});
`;
