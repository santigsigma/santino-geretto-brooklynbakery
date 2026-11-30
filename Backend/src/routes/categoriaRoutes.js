import { Router } from "express";
import categoriaController from "../controllers/CategoriaController.js";

const router = Router();

router.get("/", (req, res) => categoriaController.getAll(req, res));

export default router;
