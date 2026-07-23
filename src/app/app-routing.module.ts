import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { UserComponent } from './components/user/user.component';
import { ProductsComponent } from './components/products/products.component';
import { FairsComponent } from './components/fairs/fairs.component';
import { UserFormComponent } from './components/user/user-form/user-form.component';
import { UserDetailsComponent } from './components/user/user-details/user-details.component';
import { AuthGuard } from './services/authguard';
import { AuthComponent } from './components/auth/auth.component';

const routes: Routes = [
   {
    path: '',
    component:AuthComponent
  },
  {
    path: 'home',
    component: HomeComponent
  },
 
  {
    path: 'user',
    component: UserComponent,
    // canActivate: [AuthGuard],
    children: [
   
      {
        path: 'adduser',
        component: UserFormComponent
      
      },
      {
        path: ':userId',
        component: UserDetailsComponent
      },
      {
        path: ':userId/edit',
        component: UserFormComponent
      }
    ]
},
  {
    path: 'products',
    component: ProductsComponent
  },
  {
    path: 'fairs',
    component: FairsComponent
  },

  {
    path: '**',
    redirectTo: ''
  }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
