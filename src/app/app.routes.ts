import { Routes } from '@angular/router';
import { SignInComponent } from './sign-in/sign-in.component';
import { SignUpComponent } from './sign-up/sign-up.component';
import { HomeComponent } from './home/home.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { ClientDashboardComponent } from './client-dashboard/client-dashboard.component';
import { adminGuard } from './guard/admin.guard';
import { clientGuard } from './guard/client.guard';
import { ForbiddenComponent } from './forbidden/forbidden.component';
import { ProfileComponent } from './profile/profile.component';

export const routes: Routes = [
     { path: '', redirectTo: 'sign-up', pathMatch: 'full' },   // ✅ no slash here
  { path: 'sign-in', component: SignInComponent },
  { path: 'sign-up', component: SignUpComponent }, 
    { path: 'home', component: HomeComponent }, 
    {path:'forbidden', component:ForbiddenComponent},
        {path:'profile', component:ProfileComponent},
    { path: 'admin-dashboard', component: AdminDashboardComponent, canActivate: [adminGuard] },
  { path: 'client-dashboard', component: ClientDashboardComponent, canActivate: [clientGuard] }  ,        // optional (for signup)
  { path: '**', redirectTo: 'sign-in' }    

];
