import mongoose from "mongoose";
import { hash, compare } from "bcryptjs";
import {sign, verify} from "jsonwebtoken"

const connectToDb:() => boolean = () => {
  if (mongoose.connection.readyState === 1) {
    return true;
  }
  try {
    mongoose.connect("mongodb://localhost:27017/movie-web");
    return true;
  } catch (error) {
    console.log(error);
    return false;
  }
}

const hashPasswordGenrator = async (password: string): Promise<string> => {
  const hashPassword = await hash(password, 12);
  return hashPassword;
};

const tokenGenerator = (email: string): string => {
  const token = sign({ email }, process.env.NEXT_PUBLIC_TOKEN_KEY);
  return token;
};

const checkPassword: (
  password: string,
  hashPassword: string,
) => Promise<boolean> = async (password, hashPassword) => {
  const isValidPassWord = await compare(password, hashPassword);
  return isValidPassWord;
};

const tokenInfoChecker = (token: string) => {
  try {
    const info: string = verify(token, process.env.NEXT_PUBLIC_TOKEN_KEY);
    return info;
  } catch (error) {
    return error;
  }
} 

export {
  connectToDb,
  hashPasswordGenrator,
  tokenGenerator,
  checkPassword,
  tokenInfoChecker,
};