"use server" 
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { tokenInfoChecker } from "../utils/db-cconnection";
import userModel from "../models/user";

const isUserAccess = async () => {
  const cookiesStor = await cookies();
  const token = cookiesStor.get("authToken")?.value;

  if (!token) {
    redirect("/login");
  } else {
    type tokenInfoType = {
      email: string;
      iat: number;
    };
    const tokenInfo: tokenInfoType = tokenInfoChecker(token);
    if (!tokenInfo.email) {
      redirect("/login");
    }
  }
}

const isUserAccessForLogin = async () => {
  const cookiesStor = await cookies();
  const token = cookiesStor.get("authToken")?.value;

  if (token) {
    const tokenInfo = tokenInfoChecker(token);
    if (tokenInfo.email) {
      redirect("/dashboard");
    }
  }
}

const checkRole = async () => {
  const cookiesStor = await cookies();
  const token = cookiesStor.get("authToken")?.value;
  if (!token) {
    redirect("/login");
  } else {
    const tokenInfo = tokenInfoChecker(token);
    if (!tokenInfo.email) {
      redirect("/login");
    } else {
      const userinfo = await userModel.findOne({ email: tokenInfo.email });
      const role = userinfo.role;
      if (role !== "ADMIN") {
        redirect("/");
      }
    }
  }
}

export { isUserAccess, isUserAccessForLogin, checkRole };