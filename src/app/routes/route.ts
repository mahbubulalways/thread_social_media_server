import { Router } from "express";
import userRoute from "../module/user/user.route";
import authRoute from "../module/auth/auth.route";
import conversationRoute from "../module/conversation/conversation.route";
const router = Router();
const applicationRoutes = [
  {
    path: "/user",
    route: userRoute,
  },
  {
    path: "/auth",
    route: authRoute,
  },
  {
    path: "/conversation",
    route: conversationRoute,
  },
];

applicationRoutes.forEach((route) => router.use(route.path, route.route));
export default router;
