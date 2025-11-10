import { Request, Response, NextFunction } from 'express';

// Placeholder de autenticación / autorización.
// Actualmente permite todas las peticiones. Reemplazar la lógica por JWT / sesión.
export function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  // ejemplo: extraer token de headers y validar
  // const token = req.headers.authorization?.split(' ')[1];
  // if (!token) return res.status(401).json({ error: 'Unauthorized' });

  // Por ahora anexamos un usuario ficticio en req para futuras autorizaciones
  (req as any).user = { id: 'anonymous', roles: ['user'] };
  next();
}
