import { Router } from "express";
import { UserController } from "./user.controller";

const router = Router();

router.post("/get-started", UserController.joinUserController);
router.post("/matched", UserController.getMatchUsersController);
router.get("/:id", UserController.getSingleUserController);

export default router;
