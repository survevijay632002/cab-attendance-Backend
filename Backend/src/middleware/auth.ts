import { NextFunction, Request, Response } from "express";
import { verify } from "jsonwebtoken";
import { CabResponse } from "../types/commonType";
import { processSchema } from "zod/v4/core";

interface DecodedToken {
  role?: string;
}

interface AuthRequest extends Request {
  user?: DecodedToken;
}
export const verifyToken = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authHeader = req.get("authorization");

    if (!authHeader) {
      return CabResponse.unauthorized(res, "unauthorized user ??");
    }

    if (!authHeader?.startsWith("Bearer  ")) {
      return CabResponse.unauthorized(
        res,
        "unauthorized user bearer not found ??",
      );
    }

    // Extract token
    const token = authHeader.slice(7);

    if (!token) {
      return CabResponse.unauthorized(
        res,
        "Invalid token format. Use Bearer token",
      );
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      return CabResponse.internalServerError(
        res,
        null,
        "JWT_SECRET environment variable is not set",
      );
    }

    const verified = await verify(token, secret, (error, decoded) => {
      if (error) {
        console.log({ error });
        console.log({ secret });
        const message =
          error.name === "TokenExpiredError"
            ? "Token has expired. Please login again"
            : "Invalid token. Please login again";
        return CabResponse.forbidden(res, message);
      }

      req.user = decoded as DecodedToken;
      return next();
    });
  } catch (error: any) {
    return CabResponse.internalServerError(
      res,
      error,
      "Token validation error",
    );
  }
};
