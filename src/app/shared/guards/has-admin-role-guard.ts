import { CanActivateFn } from '@angular/router';

export const hasAdminRoleGuard: CanActivateFn = (route, state) => {
  return true;
};
