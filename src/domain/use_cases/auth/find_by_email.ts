import { type UserRepository } from "../../repositories/user_repository";

export const findByEmail =
  (repo: UserRepository) =>
  async (email: string): Promise<boolean> => {
    const exists = await repo.findByEmail(email);
    return !exists; // Retorna true si el email es válido (no existe)
  };
