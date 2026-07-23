import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Iloginuser, Iregisterlogin } from '../models/Ilogin';
import { Observable, of, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  AuthBaseUrl: string = environment.authBaseUrl;
  constructor(private _http: HttpClient, private _router: Router) { }


  login(userDetails: Iloginuser): Observable<any> {
    const loginUrl = `${this.AuthBaseUrl}/api/auth/login`;
    return this._http.post(loginUrl, userDetails);
  }


  signup(userDetails: Iregisterlogin): Observable<any> {
    const signupUrl = `${this.AuthBaseUrl}/api/auth/register`;
    return this._http.post(signupUrl, userDetails);

  }



  // login(userDetails: Iloginuser) {
  //   const loginUrl = `${this.AuthBaseUrl}/api/auth/login`;
  //   return this._http.post(loginUrl, userDetails);
  // }

  // signup(userDetails: Iregisterlogin) {
  //   const SignupUrl = `${this.AuthBaseUrl}/api/auth/register`;
  //   return this._http.post(SignupUrl, userDetails);

  // }

  logout(): Observable<{ msg: string }> {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    this._router.navigate(['/']);
    return of({
      msg: 'LOGIN SUCCESSFULLY!!!!!!!!!'
    })



  }

  savetoken(token: string) {
    localStorage.setItem('token', token);
  }

  saveuserRole(userRole: string) {
    localStorage.setItem('userRole', userRole);
  }

  gettoken(): string | null {
    return localStorage.getItem('token');
  }

  getuserrole() {
    return localStorage.getItem('userRole');
  }


}


