// infrastructure/validators/email_validator.ts
import { findByEmail } from "../../domain/use_cases/auth/find_by_email";
import { adminApiRepository } from "../api/admin/admin_api_repository";

export const emailValidator = {
  isUnique: async (email: string): Promise<boolean> => {
    const execute = findByEmail(adminApiRepository);
    return await execute(email);
  }
};