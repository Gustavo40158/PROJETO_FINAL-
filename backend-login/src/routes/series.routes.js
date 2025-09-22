import { Router } from "express";
import {
  createSerie,
  getSeries,
  getSerieById,
  updateSerie,
  deleteSerie,
} from "../controllers/series.controller.js";

const router = Router();

router.post("/", createSerie);     // Criar
router.get("/", getSeries);        // Listar todas
router.get("/:id", getSerieById);  // Buscar por ID
router.put("/:id", updateSerie);   // Atualizar
router.delete("/:id", deleteSerie);// Deletar

export default router;
