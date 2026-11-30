import { Router } from "express";
import pedidoController from "../controllers/PedidoController.js";
import authenticate from "../middlewares/authenticate.js";

const router = Router();

router.use(authenticate);

router.get("/", (req, res) => pedidoController.getMine(req, res));
router.get("/:id", (req, res) => pedidoController.getById(req, res));
router.post("/", (req, res) => pedidoController.create(req, res));
router.patch("/:id/cancelar", (req, res) => pedidoController.cancel(req, res));

export default router;
