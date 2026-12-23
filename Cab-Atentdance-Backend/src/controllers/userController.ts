import { date, email, z } from "zod";

import { Request, Response } from "express";
import {
  ApiError,
  ApiSuccess,
  loginType,
  CabResponse,
  UserCreateType,
  userList,
} from "../types/commonType";
import {
  generatedHash,
  getAlluser,
  getByEmail,
  userCreate,
} from "../services/userSevice";
import bcrypt from "bcrypt";
import { ParamsDictionary } from "express-serve-static-core";
import jwt, { SignOptions } from "jsonwebtoken";
import { validationVerify } from "../middleware/validation/validationVerify";
import {
  createUserValidation,
  loginValidation,
} from "../middleware/validation/validationLogin";
import { sendEmail } from "../services/email";
import { sendWhatsApp } from "../services/messageService";

export const createUser = async (
  req: Request<ParamsDictionary, any, any, UserCreateType>,
  res: Response,
): Promise<Response> => {
  try {
    const data = await validationVerify(createUserValidation, req.body);

    if (!data.success) {
      return CabResponse.notFound(res, data.error);
    }

    const { email, username, password } = data.data;

    const datas = {
      username,
      password,
      email,
    };

    const result = await userCreate(datas);
    console.log(result);

    const subject = `Welcome! Your Account is Ready`;
    const html = `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
  <div style="background-color: #007bff; color: white; padding: 20px; text-align: center;">
    <h2 style="margin: 0;">Account Created Successfully</h2>
  </div>
  <div style="padding: 20px; color: #333;">
    <p>Hello <strong>${result.username}</strong>,</p>
    <p>Your account has been created. You can now log in to the system using the credentials below:</p>
    
    <div style="background-color: #f9f9f9; padding: 15px; border-left: 4px solid #007bff; margin: 20px 0;">
      <h3 style="margin-top: 0; color: #007bff;">Login Credentials:</h3>
      <ul style="list-style-type: none; padding-left: 0;">
        <li style="margin-bottom: 8px;"><strong>Username:</strong> ${result.username}</li>
        <li style="margin-bottom: 8px;"><strong>Email:</strong> ${result.email}</li>
        <li style="margin-bottom: 8px;"><strong>Email:</strong> ${password}</li>
      </ul>
    </div>
    
    <p>If you have any questions or need assistance, feel free to contact our support team.</p>
    <br />
    <p>Best Regards,</p>
    <p><strong>Support Team</strong></p>
  </div>
  <div style="background-color: #f1f1f1; color: #777; text-align: center; padding: 10px; font-size: 12px;">
    &copy; ${new Date().getFullYear()} Your Company Name. All rights reserved.
  </div>
</div>
`;
    const text = `
Hello ${result.username},

Welcome! Your user account has been successfully created.

Here are your login details:
Username: ${result.username}
Email: ${result.email}
password:${password}

You can now log in to the system using your email and password.

Best regards,
Support Team
`;
    await sendEmail(result.email, subject, text, html);

    sendWhatsApp(
      "8010727367",
      "Hello from CAB Attendance Account is Created",
    ).then(
      (m) => console.log("Sent:", m.sid),
      (e) => console.error("Error:", e.code, e.message),
    );
    return CabResponse.success(res, result, "done ");
  } catch (error) {
    return CabResponse.internalServerError(res, error, "server error");
  }
};

export const login = async (
  req: Request<ParamsDictionary, any, any, loginType>,
  res: Response,
): Promise<Response> => {
  try {
    const data = await validationVerify(loginValidation, req.body);

    console.log(data);

    if (!data.success) {
      return CabResponse.notFound(res, "data not found");
    }

    const { email, password } = data.data;

    const exist = await getByEmail(email);

    if (!exist) {
      return CabResponse.notFound(res, "email user not found");
    }

    const isMatch = await bcrypt.compare(password, exist.password);

    console.log(isMatch);

    let token: any;
    if (isMatch) {
      token = jwt.sign(
        {
          id: exist.id,
          username: exist.username,
          email: exist.email,
        },
        process.env.JWT_SECRET as string,
        {
          expiresIn: process.env.JWT_EXPIRES_IN as SignOptions["expiresIn"],
        },
      );
    }

    const datas = {
      user: exist.username,
      email: exist.email,
      password: exist.password,
      token: token,
    };

    return CabResponse.success(
      res,
      datas,
      "welcome to company You succefull login",
    );
  } catch (error) {
    return CabResponse.internalServerError(res, error, "server error");
  }
};

export const getAllListview = async (
  req: Request<ParamsDictionary, any, any, userList>,
  res: Response,
): Promise<Response> => {
  try {
    const { sortby, search, username, email } = req.query;

    const filter: userList = {
      sortby,
      email,
      username,
      search,
    };

    const result = await getAlluser(filter);
    return CabResponse.success(res, result, "all user fetch successfull");
  } catch (error) {
    console.log(error);
    return CabResponse.internalServerError(res, error, "server error");
  }
};

// export const createRole =()
