import type { UserRepository } from "../../../domain/repositories/user_repository";
import type { User } from "../../../domain/models/user";
import type { RegisterAdminResponse } from "../../../domain/dto/register_admin_response";
import type { RegisterAdminInput } from "../../../domain/dto/register_admin_input";
import api from "../api";
const baseUrl = "http://localhost:3000/uasistencia";

export const adminApiRepository: UserRepository = {
  async create(user: RegisterAdminInput): Promise<RegisterAdminResponse> {
    const res = await api.post(`/auth/register-first`, user);
    return await res.data;
  },

  async findByEmail(email: string): Promise<boolean> {
    const res = await api.get(`/auth/findByEmail?email=${email}`);
    return await res.data;
  },

  async getAll(): Promise<User[]> {
    const res = await api.get(baseUrl);
    return await res.data;
  },

  async verifyToken(token: string): Promise<RegisterAdminResponse> {
    const res = await api.post(`/auth/me`, { token });
    return await res.data;
  },

  async login(user: {
    email: string;
    password: string;
  }): Promise<RegisterAdminResponse> {
    const res = await api.post(`/auth/login`, user);
    return await res.data;
  },
};
