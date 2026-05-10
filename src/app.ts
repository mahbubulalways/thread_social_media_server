import express, { Application, Request, Response } from "express";
import cors from "cors";
import cookirParser from "cookie-parser";
import globalErrorHandler from "./app/middleware/globalErrorHandler";
import notFound from "./app/middleware/notFound";
import { StatusCodes } from "http-status-codes";
import aplicationRoutes from "./app/routes/route";
const app: Application = express();
app.use(express.json());
app.use(cors({ origin: "*" }));
app.use("/api/v1", aplicationRoutes);
app.get("/", (req: Request, res: Response) => {
  res.status(StatusCodes.OK).json({
    success: true,
    statusCode: StatusCodes.OK,
    message: "Server is under development!",
  });
});
app.use(globalErrorHandler);
app.use(notFound);
export default app;
