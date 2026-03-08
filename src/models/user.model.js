import { randomUUID } from "crypto";

const users = [];

export const createUser = ({ email, passwordHash }) => {
  const user = {
    id: randomUUID(),
    email: email.toLowerCase().trim(),
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  return user;
};

export const findUserByEmail = (email) => {
  return users.find((user) => user.email === email.toLowerCase().trim());
};

export const findUserById = (id) => {
  return users.find((user) => user.id === id);
};

export const getAllUsers = () => {
  return users;
};
