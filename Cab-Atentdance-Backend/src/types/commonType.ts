import { Request, Response } from "express";
import { email, string } from "zod";
import { omit } from "zod/mini";

//Readonly //Record

export type UserCreateType = {
  username: string;
  email: string;
  password: string;
  roleId?: string;
};

export type loginType = {
  email: string;
  password: string;
};

export interface shop {
  readonly id: number;
  name: string;
}

export interface discontCalculator {
  (pricse: number): number;
}

export interface AddNmae<T> {
  (name: T): T;
}

export interface dataShap {
  username: string;
  password: string;
}

export interface Ids {
  ids?: string;
}

export interface TeaMachine {
  start(): void;
  stop(): void;
}

export interface ApiSuccess<T = any> {
  success: true;
  result: T;
  message?: string;
}

export interface ApiError<T = any> {
  success: false;
  message?: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;
export class CabResponse {
  static success<T>(
    res: Response<ApiSuccess<T>>,
    result: T,
    message = "done",
    status = 200,
  ): Response<ApiSuccess<T>> {
    return res.status(status).json({
      success: true,
      result,
      message,
    });
  }

  static notFound<T>(
    res: Response<ApiResponse<T>>,
    result: T,
    message = "data not found",
    status = 404,
  ): Response<ApiResponse<T>> {
    return res.status(status).json({
      success: false,

      message,
    });
  }

  static error<T>(
    res: Response<ApiResponse<T>>,
    message = "Internal Server Error",
    errors: any = null,
    status = 400,
  ): Response<ApiResponse<T>> {
    return res.status(status).json({
      success: false,
      message,
      errors,
    });
  }

  static validationFailed(
    res: Response,
    errors: any,
    message = "Validation failed",
  ) {
    console.error("Validation errors:", errors);
    return this.error(res, message, errors, 422);
  }
  static unauthorized(res: Response, message = "Unauthorized access attempt") {
    console.error("Unauthorized access attempt:", { message });
    return this.error(res, message, null, 401);
  }

  static forbidden(
    res: Response,
    message = "Access denied: You are not allowed to access this resource",
  ) {
    console.error("Forbidden access attempt:", { message });
    return this.error(res, message, null, 403);
  }

  static badRequest(
    res: Response,
    errors: any = null,
    message = "Bad Request",
  ) {
    console.error("Bad Request errors:", message);
    return this.error(res, message, errors, 400);
  }

  static internalServerError<T>(
    res: Response<ApiResponse<T>>,
    result: T,
    message = "server error",
    status = 500,
    errors: any = null,
  ): Response<ApiResponse<T>> {
    return res.status(status).json({
      success: false,
      message,
      errors,
    });
  }
}

export interface DecodedToken {
  userId: string;
  role?: string; // enum role name (kept for bootstrapping / display)
  roleId?: string;
  email?: string;
  [key: string]: any;
}

export interface AuthRequest extends Request {
  user?: DecodedToken;
  permissionCodes?: string[];
}

export interface userList {
  search?: string;
  sortby?: string;
  email?: string;
  username?: string;
}

export interface createRoleType {
  roleId: string;
  roleName: string;
  roleType: string;
}

// function func<T>(arr: T[]) {
//   return console.log(arr[0]);
// }

// func([1, 2, 3, 4, 5, 6])
// func(["v", "i", "d", "y", "a"])

// const arr = ["v", "i", "d", "y", "a"]

// // console.log(qmsrespone.success(numberArr));

// console.log(machine
// )

// interface rating extends User {
//   // [flavour:string]:string
//   masala: string,
//   chaipatii: string,
//   masalaChai: string
// }
type Rolepermission = {
  id: string;
  roleName: string;
};

export type roleCreate = Omit<Partial<Rolepermission>, "id">;

// const ratings: Omit<rating, 'masala'> = { // omit<..TYpe / interfaceName , "...kadun daiche hy tay column cha  name" > // omit kadun takaiche hy mala
//    username: "helloo",
//   email: '@gmailc.com',
//   password: '12#$#$##@',
//   chaipatii: `4.6`,
//   masalaChai: `4.7`
// }

let data: roleCreate = {
  roleName: "Admin",
};

const apply: discontCalculator = (p) => p * 0.5;

// console.log(apply(5)
// );

const machine: TeaMachine = {
  start() {
    console.log(`Machine start`);
  },
  stop() {
    console.log(`machine stop`);
  },
};
