import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router)

  // Return true if the user is logged in, otherwise false
  return authService.getAuthState().pipe(
    map((user) => {
      if(user){
        return true;
      }
      localStorage.setItem("returnUrl", state.url);
      router.navigate(['/login/'], {queryParams:{returnUrl: state.url}})
      return false;
    })
  );
};
