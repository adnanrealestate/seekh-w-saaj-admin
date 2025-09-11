import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { Orders } from './pages/orders/orders';
import { Customers } from './pages/customers/customers';
import { MenuItems } from './pages/menu-items/menu-items';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'orders', component: Orders },
  { path: 'customers', component: Customers },
  { path: 'menu-items', component: MenuItems }
];
