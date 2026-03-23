import { HttpError } from '../utils/http-error.js';

export async function authGuard(request: any) {
  try {
    await request.jwtVerify();
  } catch {
    throw new HttpError(401, 'Nao autorizado');
  }
}

export function requireRole(roles: string[]) {
  return async function (request: any) {
    await authGuard(request);
    const role = request.user?.role;
    if (!role || !roles.includes(role)) {
      throw new HttpError(403, 'Acesso negado');
    }
  };
}
