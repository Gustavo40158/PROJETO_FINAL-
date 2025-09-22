import { Router } from "express";
import {
  createGenero,
  getGeneros,
  getGeneroById,
  updateGenero,
  deleteGenero,
} from "../controllers/generos.controller.js";

const router = Router();

router.post("/", createGenero);     // Criar
router.get("/", getGeneros);        // Listar todos
router.get("/:id", getGeneroById);  // Buscar por ID
router.put("/:id", updateGenero);   // Atualizar
router.delete("/:id", deleteGenero);// Deletar

export default router;
