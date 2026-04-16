import { Routes ,RouterModule} from '@angular/router';
import { Login } from './auth/login/login';
import { Signup } from './auth/signup/signup';
import { UsersComponent } from './auth/users/users';
import { Auth } from './auth/auth';
import  { TodosComponent } from './todos/todos';
import { MainLayoutComponent } from './layouts/main-layout/main-layout';
import { SimpleLayoutComponent } from './layouts/simple-layout/simple-layout';
import { NgModule } from '@angular/core';
import { AuthGuard } from './auth/guards/auth.guard';
export const routes: Routes = [

 
  { path: 'login', component: Login },

  {
    path: 'app',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'todos', component: TodosComponent },
      { path: 'users', component: UsersComponent }
    ]
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}