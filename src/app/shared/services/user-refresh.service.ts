import { inject, Injectable } from '@angular/core';
import { jwtDecode } from 'jwt-decode';
import { ILoggedInUser } from '../interfaces/user.interface';
import { UserService } from './user.service';

@Injectable({
  providedIn: 'root',
})
export class UserRefreshService {
  userService = inject(UserService)
  user = this.userService.user;

  constructor() {
    console.log("User Refresh Service 2222222");
    const access_token = localStorage.getItem('access_token')
    if (access_token) {
      const decodedTokenSubject = jwtDecode(access_token) as unknown as ILoggedInUser
      this.user.set({
        username: decodedTokenSubject.username,
        email: decodedTokenSubject.email,
        roles: decodedTokenSubject.roles
      })
    }
  }

  readMe(){
    console.log("Read Refresh Service");
  }

}