import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';
import { SnackbarService } from 'src/app/services/snackbar.service';
@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent implements OnInit {
loginForm!:FormGroup;
 SignupForm!:FormGroup;
isLoginMode = false;

switchMode() {
  this.isLoginMode = !this.isLoginMode;
}
constructor(
  private _auth: AuthService,
  private _sanckbar: SnackbarService,
  private _router: Router){}

  

ngOnInit(): void {
this.createLoginform();
this.createsignupform();
}

createLoginform(){
  this.loginForm=new FormGroup({
    email:new FormControl(null, [Validators.required, Validators.email]),
     password:new FormControl(null, Validators.required)
  })
}

createsignupform() {
  this.SignupForm = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, Validators.required),
    userRole: new FormControl('admin', Validators.required)
  });
}

isLogin = false;


onLogin(){
if (this.loginForm.invalid) {
  this.loginForm.markAllAsTouched();
}else{
  console.log('loginform is valid');

let userDetails = this.loginForm.value;
console.log(userDetails);
this._auth.login(userDetails).subscribe({
  next:(data)=>{
    console.log(data);
    this._sanckbar.openSnackBar(data);
      this.loginForm.reset();
    this._router.navigate(['user']);
  }
})
  
  
}
}

onSignupform(){

 if (this.SignupForm.invalid) {
  this.SignupForm.markAllAsTouched();
}else{
  console.log('SignupForm is valid');

let userDetails= this.SignupForm.value;
console.log(userDetails);

this._auth.signup(userDetails).subscribe({
  next:(data) =>{
    console.log(data);
  this._sanckbar.openSnackBar(data);
  this.SignupForm.reset();
  this._router.navigate(['user']);
  }
})
  
}
}
}