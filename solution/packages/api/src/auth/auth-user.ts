import { UserRole } from "../common/enums.js";

export interface AuthUser {
  id: number;
  role: UserRole;
}

export interface AuthProfile {
  id: number;
  phone: string;
  lastName: string;
  firstName: string;
  middleName: string | null;
  role: UserRole;
}

export interface JwtPayload {
  sub: number;
  role: UserRole;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthUser;
    }
  }
}
