import { Router } from "express";
import productoController from "../controllers/ProductoController.js";

const router = Router();

router.get("/", (req, res) => productoController.getAll(req, res));
router.get("/:id", (req, res) => productoController.getById(req, res));
router.post("/", (req, res) => productoController.create(req, res));
router.put("/:id", (req, res) => productoController.update(req, res));
router.delete("/:id", (req, res) => productoController.delete(req, res));

export default router;
