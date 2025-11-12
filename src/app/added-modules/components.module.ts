import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppRoutingModule } from '../app-routing.module';

import { ManageOrdersComponent } from '../components/admin/manage-orders/manage-orders.component';
import { ManageProductsComponent } from '../components/admin/manage-products/manage-products.component';
import { CartComponent } from '../components/cart/cart.component';
import { CheckoutComponent } from '../components/checkout/checkout.component';
import { HomeComponent } from '../components/home/home.component';
import { LoginComponent } from '../components/login/login.component';
import { NavbarComponent } from '../components/navbar/navbar.component';
import { NotAllowedComponent } from '../components/not-allowed/not-allowed.component';
import { NotFoundComponent } from '../components/not-found/not-found.component';
import { OrderComponent } from '../components/order/order.component';
import { MaterialModule } from './material.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';


const components = [
  ManageOrdersComponent,
  ManageProductsComponent,
  CartComponent,
  CheckoutComponent,
  HomeComponent,
  LoginComponent,
  NavbarComponent,
  NotAllowedComponent,
  NotFoundComponent,
  OrderComponent
  
]

@NgModule({
  declarations: [components],
  imports: [
    CommonModule,
    AppRoutingModule,
    MaterialModule,
    BrowserAnimationsModule,
    FormsModule
    
  ],
  exports:[
    components
  ]
})
export class ComponentsModule { }
