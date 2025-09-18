import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { LoginComponent } from './login/login.component';
import { MujerComponent } from './mujer/mujer.component';
import { NovedadesComponent } from './novedades/novedades.component';
import { HombreComponent } from './hombre/hombre.component';
import { RegisterComponent } from './register/register.component';
import { HomeUnoComponent } from './home-uno/home-uno.component';



export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'home', component: HomeComponent },
    { path: 'login', component: LoginComponent },
    { path: 'mujer', component: MujerComponent },
    { path: 'novedades', component: NovedadesComponent },
    { path: 'hombre', component: HombreComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'home-uno', component: HomeUnoComponent }, 
];
