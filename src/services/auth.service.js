import bcrypt from "bcrypt";
import { createUser, findUserByEmail } from "../models/user.model.js";

export const registerUser = async ({ email, password }) => {
  const normalizedEmail = email?.toLowerCase().trim();

  if (!normalizedEmail || !password) {
    throw new Error("Email and password are required");
  }

  const existingUser = findUserByEmail(normalizedEmail);

  if (existingUser) {
    throw new Error("User already exists");
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const user = createUser({
    email: normalizedEmail,
    passwordHash,
  });

  return {
    id: user.id,
    email: user.email,
    createdAt: user.createdAt,
  };
};

export const loginUser = async ({ email, password }) => {
  const normalizedEmail = email?.toLowerCase().trim();

  if (!normalizedEmail || !password) {
    throw new Error("Email and password are required");
  }

  const user = findUserByEmail(normalizedEmail);
  // comment added
  if (!user) {
    throw new Error("Invalid credentials");
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new Error("Invalid credentials");
  }

  return user;
};
