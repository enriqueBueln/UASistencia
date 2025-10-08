import { create } from "zustand";
import type { RegisterAdminResponse } from "../domain/dto/register_admin_response";
import type { School } from "../domain/models/school";
import type { User } from "../domain/models/user";
import { persist } from "zustand/middleware";

type AuthState = {
  currentUser: User | null;
  currentSchool: School | null;
  token: string | null;
  isLoading?: boolean;
  setAuth: (data: RegisterAdminResponse) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      currentUser: null,
      currentSchool: null,
      token: null,
      isLoading: false,
      setAuth: (data) =>
        set({
          currentUser: data.user,
          currentSchool: data.school,
          token: data.token,
          isLoading: false,
        }),
      logout: () => set({ currentUser: null, currentSchool: null, token: null }),
    }),
    {
      name: "auth-storage", // nombre de la clave en localStorage
      partialize: (state) => ({
        currentUser: state.currentUser,
        currentSchool: state.currentSchool,
        token: state.token,
      }),
    }
  )
);
