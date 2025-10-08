import type { User } from "../models/user";
import type { School } from "../models/school";

export interface RegisterAdminResponse {
  user: User;
  school: School;
  token: string;
}
