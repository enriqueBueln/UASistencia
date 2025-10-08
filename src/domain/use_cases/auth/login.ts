import type { RegisterAdminResponse } from "../../dto/register_admin_response";
import { type UserRepository } from "../../repositories/user_repository";

export const login =
  (repo: UserRepository) =>
  async ({ email, password }: { email: string; password: string }): Promise<RegisterAdminResponse> => {
    const response = await repo.login({ email, password });
    return response;
  };
