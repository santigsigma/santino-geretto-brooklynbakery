import { Router } from "express";
import authRoutes from "./authRoutes.js";
import categoriaRoutes from "./categoriaRoutes.js";
import pedidoRoutes from "./pedidoRoutes.js";
import productoRoutes from "./productoRoutes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/categorias", categoriaRoutes);
router.use("/pedidos", pedidoRoutes);
router.use("/productos", productoRoutes);

export default router;
