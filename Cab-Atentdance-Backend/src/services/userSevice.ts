import { email } from "zod";
import { prisma } from "../prisma";
import { dataShap, UserCreateType, userList } from "../types/commonType";
import bcrypt from "bcryptjs";

export const generatedHash = async (password: string) => {
  try {
    const haashedPassword = await bcrypt.hash(password, 10);
    return haashedPassword;
  } catch (error) {
    throw error;
  }
};

export const userCreate = async (data: UserCreateType) => {
  try {
    const hashed = await bcrypt.hash(data.password, 10);
    const datas = {
      username: data.username,
      email: data.email,
      password: hashed,
    };
    const result = await prisma.user.create({
      data: datas,
    });
    return result;
  } catch (error) {
    throw error;
  }
};
export const getByEmail = async (email: string) => {
  try {
    const data = await prisma.user.findFirst({
      where: {
        email: email,
        isDeleted: false,
      },
    });

    return data;
  } catch (error) {
    throw error;
  }
};

export const getAlluser = async (filter: userList) => {
  try {
    const whereclause: any = {
      isDeleted: false,
    };

    let sortby: any;
    if (filter.sortby) {
      sortby = String(filter.sortby) == "old" ? "asc" : "desc";
    }

    console.log(sortby);

    if (filter.search) {
      whereclause.OR = [
        {
          username: {
            contains: filter.search,
          },
        },
        {
          email: {
            contains: filter.search,
          },
        },
      ];
    }

    if (filter.email) {
      whereclause.email = filter.email;
    }
    if (filter.username) {
      whereclause.username = filter.username;
    }

    console.log(filter);
    const result = await prisma.user.findMany({
      where: whereclause,
      orderBy: {
        createdAt: sortby,
      },
    });
    return result;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
