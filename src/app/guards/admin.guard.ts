import { CanActivateFn, Router } from '@angular/router';
import { UserService } from '../services/user.service';
import { inject } from '@angular/core';
import { map } from 'rxjs';

export const adminGuard: CanActivateFn = (route, state) => {
  const user = inject(UserService);
  const router = inject(Router)

  return user.isAdmin$.pipe(map((user)=>{
    if(user){
      return true;
    }
    router.navigate(['/not-allowed/']);
    return false;
  }));
};
