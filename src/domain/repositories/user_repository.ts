import type { LoginFormData } from "../../presentation/schemas/auth_schemas";
import type { RegisterAdminInput } from "../dto/register_admin_input";
import type { RegisterAdminResponse } from "../dto/register_admin_response";
import { type User } from "../models/user";

export type UserRepository = {
  create: (user: RegisterAdminInput) => Promise<RegisterAdminResponse>;
  findByEmail: (email: string) => Promise<boolean>;
  getAll: () => Promise<User[]>;
  verifyToken: (token: string) => Promise<RegisterAdminResponse>;
  login: (data: LoginFormData) => Promise<RegisterAdminResponse>;
};
