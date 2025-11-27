import { Response } from "express";

export const responseSuccess = (
  res: Response,
  data: any,
  message = "Success",
  code = 200
) => {
  return res.status(code).json({
    status: true,
    message,
    data,
  });
};

export const responseError = (
  res: Response,
  message = "Error",
  code = 400
) => {
  return res.status(code).json({
    status: false,
    message,
  });
};
