import { Router } from "express";
import { createTask, deleteTask, getTaskById, getTasks, markTaskAsComplete, updateTask } from "../controllers/tasks.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();

router.use(requireAuth);

router.post("/createTask", createTask);
router.get("/getTasks", getTasks);
router.patch("/:id/complete", markTaskAsComplete);
router.delete("/deleteTask/:id", deleteTask);
router.get("/getTaskById", getTaskById);
router.post("/updateTask", updateTask);

export default router;
