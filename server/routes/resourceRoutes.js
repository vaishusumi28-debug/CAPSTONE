import { Router } from "express";
import {
  getResources, getResource, createResource, updateResource, deleteResource
} from "../controllers/resourceController.js";
import { requireAdmin } from "../middleware/authMiddleware.js";

const router = Router();
router.get("/", getResources);
router.get("/:id", getResource);
router.post("/", requireAdmin, createResource);
router.put("/:id", requireAdmin, updateResource);
router.delete("/:id", requireAdmin, deleteResource);
export default router;
