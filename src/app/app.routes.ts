import { Routes } from '@angular/router';
import { MenuListComponent } from './components/menu-list/menu-list.component';
import { OrderFormComponent } from './components/order-form/order-form.component';

export const routes: Routes = [
  { path: 'menu', component: MenuListComponent },
  { path: 'order', component: OrderFormComponent },
  { path: '', redirectTo: 'menu', pathMatch: 'full' } // Default page
];
