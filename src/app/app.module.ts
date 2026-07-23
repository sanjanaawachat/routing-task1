import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './components/home/home.component';
import { UserComponent } from './components/user/user.component';
import { ProductsComponent } from './components/products/products.component';
import { FairsComponent } from './components/fairs/fairs.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { UserDetailsComponent } from './components/user/user-details/user-details.component';
import { UserFormComponent } from './components/user/user-form/user-form.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatIconModule} from '@angular/material/icon';

import { GetConfirmComponent } from './components/get-confirm/get-confirm.component';
import { AuthComponent } from './components/auth/auth.component';
import { HttpClientModule } from '@angular/common/http';
@NgModule({
  declarations: [
    AppComponent,
    AuthComponent,
    HomeComponent,
    UserComponent,
    ProductsComponent,
    FairsComponent,
    NavbarComponent,
    UserDetailsComponent,
    UserFormComponent,
    GetConfirmComponent,

  ],
imports: [
  BrowserModule,
  BrowserAnimationsModule,
  AppRoutingModule,
  CommonModule,
ReactiveFormsModule,
  HttpClientModule,
  MatButtonModule,
  MatCardModule,
  MatDialogModule,
  MatSnackBarModule,
  MatIconModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
