import express from "express";
import equiposRouter from "./routes/equipos.routes.js";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({
    mensaje: "API de Liga de Volleyball funcionando"
  });
});

app.use("/api/equipos", equiposRouter);

app.use((_req, res) => {
  res.status(404).json({
    mensaje: "Ruta no encontrada"
  });
});

export default app;