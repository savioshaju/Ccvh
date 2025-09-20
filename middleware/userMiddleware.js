import { statusCodes } from "../helpers/userHelper.js";

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;
  const badRequest = statusCodes.find((item) => item.code === 400);

  if (!email) {
    return res.status(badRequest.code).json({
      item: "email",
      message: `${badRequest.message}: Email is required`
    });
  }

  if (!password) {
    return res.status(badRequest.code).json({
      item: "password",
      message: `${badRequest.message}: Password is required`
    });
  }

  next();
};
