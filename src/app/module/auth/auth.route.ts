import { Router } from "express";
import { AuthController } from "./auth.controller";

const router = Router();
router.post("/verify", AuthController.verifyOtpController);
router.post("/resend-otp", AuthController.resendOtpController);
export default router;
