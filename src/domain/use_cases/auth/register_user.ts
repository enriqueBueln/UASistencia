import type { RegisterAdminInput } from "../../dto/register_admin_input";
import type { RegisterAdminResponse } from "../../dto/register_admin_response";
import { type UserRepository } from "../../repositories/user_repository";

export const createAdmin =
  (repo: UserRepository) =>
  async (input: RegisterAdminInput): Promise<RegisterAdminResponse> => {
    // const existing = await repo.findByEmail(input.email);
    // if (existing) throw new Error("Email already exists");

    return repo.create(input);
  };
