import { Request, Response, NextFunction } from 'express';
import { IUser } from '../types/auth';

const rolesPermissions = {
  admin: ['manage_users', 'manage_listings', 'view_audit_logs'],
  user: ['create_listing', 'view_listing'],
};

export const checkPermissions = (action: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user as IUser;
    const userPermissions = rolesPermissions[user.role] || [];

    if (!userPermissions.includes(action)) {
      return res.sendStatus(403);
    }
    next();
  };
};