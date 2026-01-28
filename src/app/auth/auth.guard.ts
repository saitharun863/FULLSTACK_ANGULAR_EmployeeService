import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {
  const router = inject(Router);

  // sessionStorage only stores strings; we try to parse boolean first.
  const raw = sessionStorage.getItem('is_logged_in');
  let loggedIn = false;
  if (raw) {
    try {
      loggedIn = JSON.parse(raw) === true; // handles "true" serialized as boolean
    } catch {
      loggedIn = raw === 'true';           // backward-compat if it was saved as "true"
    }
  }

  if (loggedIn) return true;

  router.navigate(['/Login']);
  return false;
};
