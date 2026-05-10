import { NextFunction, Request, Response } from "express";
import { StatusCodes } from "http-status-codes";
import { Config } from "../../config";
import { IErrorSources } from "../../interface";

const globalErrorHandler = (
  error: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  let message = error.message || "Something went wrong";
  let statusCode = error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;

  // console.log(error instanceof Prisma.PrismaClientKnownRequestError);
  let errorSources: IErrorSources = [
    {
      path: "",
      message: "Something went wrong",
    },
  ];

  res.status(statusCode).json({
    statusCode: statusCode,
    success: false,
    message: message,
    errorSources: errorSources,
    stack: Config.NODE_ENV === "development" && error.stack,
  });
};

export default globalErrorHandler;
