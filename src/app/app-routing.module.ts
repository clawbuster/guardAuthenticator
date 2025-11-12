import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import path from 'path';
import { HomeComponent } from './components/home/home.component';
import { CartComponent } from './components/cart/cart.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { LoginComponent } from './components/login/login.component';
import { OrderComponent } from './components/order/order.component';
import { ManageOrdersComponent } from './components/admin/manage-orders/manage-orders.component';
import { ManageProductsComponent } from './components/admin/manage-products/manage-products.component';
import { authGuard } from './guards/auth.guard';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { adminGuard } from './guards/admin.guard';

const routes: Routes = [
  {path:"", component:HomeComponent},
  {path:"cart", component:CartComponent, canActivate:[authGuard]},
  {path:"checkout", component:CheckoutComponent, canActivate:[authGuard]},
  {path:"login", component:LoginComponent},
  {path:"order", component:OrderComponent, canActivate:[authGuard]},
  {path:"manOrder", component:ManageOrdersComponent, canActivate:[authGuard, adminGuard]},
  {path:"manProduct", component:ManageProductsComponent, canActivate:[authGuard, adminGuard]},
  {path:"**", component:NotFoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
