import { adminApiRepository } from "../infrastructure/api/admin/admin_api_repository";
import type { RegisterAdminResponse } from "../domain/dto/register_admin_response";
import type { RegisterAdminInput } from "../domain/dto/register_admin_input";
import { create } from "zustand";
import { createAdmin } from "../domain/use_cases/auth/register_user";
import { findByEmail } from "../domain/use_cases/auth/find_by_email";
import { login } from "../domain/use_cases/auth/login";
import type { LoginFormData } from "../presentation/schemas/auth_schemas";

type AdminState = {
  admins: RegisterAdminResponse[];
  createAdmin: (input: RegisterAdminInput) => Promise<RegisterAdminResponse>;
  loadAdmins: () => Promise<void>;
  findAdminByEmail: (email: string) => Promise<boolean>;
  login: (data: LoginFormData) => Promise<RegisterAdminResponse>;
  isLoading?: boolean
};

export const useAdminStore = create<AdminState>((set) => ({
  admins: [],

  createAdmin: async (input) => {
    set({ isLoading: true });
    const execute = createAdmin(adminApiRepository);
    const response = await execute(input);
    set((state) => ({ admins: [...state.admins, response], isLoading: false }));
    return response;
  },

  loadAdmins: async () => {
    // const admins = await adminApiRepository.getAll();
    // set({ admins });
  },
  findAdminByEmail: async (email) => {
    const execute = findByEmail(adminApiRepository);
    const exists = await execute(email);
    return !!exists;
  },
  login: async (data: LoginFormData) => {
    set({ isLoading: true });
    const execute = login(adminApiRepository);
    const response = await execute(data);
    set((state) => ({ admins: [...state.admins, response], isLoading: false }));
    return response;
  },
}));
