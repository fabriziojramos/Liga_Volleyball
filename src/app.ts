import express from "express";
import teamRoutes from "./routes/team.routes.js";
import arbitrosRouter from "./routes/arbitros.routes.js";
import torneosRouter from "./routes/torneos.routes.js";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    mensaje: "API de Liga de Volleyball funcionando",
    rutas: {
      arbitros: "/api/arbitros",
      torneos: "/api/torneos",
      partidos: "/api/torneos/:torneoId/partidos"
    }
  });
});

app.use("/api/arbitros", arbitrosRouter);
app.use("/api/torneos", torneosRouter);
app.use("/api/equipos", teamRoutes);

app.use((_req, res) => {
  res.status(404).json({
    mensaje: "Ruta no encontrada"
  });
});

export default app;
