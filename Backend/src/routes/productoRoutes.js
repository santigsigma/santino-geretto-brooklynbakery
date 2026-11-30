import { Router } from "express";
import productoController from "../controllers/ProductoController.js";
import authenticate from "../middlewares/authenticate.js";
import authorize from "../middlewares/authorize.js";
import { Roles } from "../enums/Roles.js";

const router = Router();
const adminOnly = [authenticate, authorize(Roles.ADMIN)];

router.get("/", (req, res) => productoController.getAll(req, res));
router.get("/:id", (req, res) => productoController.getById(req, res));
router.post("/", adminOnly, (req, res) => productoController.create(req, res));
router.put("/:id", adminOnly, (req, res) => productoController.update(req, res));
router.delete("/:id", adminOnly, (req, res) => productoController.delete(req, res));

export default router;
