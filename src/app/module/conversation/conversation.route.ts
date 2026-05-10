import { Router } from "express";
import AuthGuard from "../../middleware/AuthGuard";
import { ConversationController } from "./conversation.controller";

const router = Router();
router.post(
  "/create",
  AuthGuard("user", "admin"),
  ConversationController.createConversationController,
);
router.get(
  "/load-chats",
  AuthGuard("user", "admin"),
  ConversationController.loadChattingPeopleController,
);
router.get(
  "/load",
  AuthGuard("user", "admin"),
  ConversationController.loadConversationController,
);

export default router;
