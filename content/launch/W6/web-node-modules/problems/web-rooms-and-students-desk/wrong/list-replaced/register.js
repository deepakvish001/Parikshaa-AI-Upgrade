import { openRegister } from "./book.js";

// This line runs once, however many files import the register.
export const register = openRegister();
export const { beds, students } = register;
