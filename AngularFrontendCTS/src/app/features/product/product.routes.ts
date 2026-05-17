import { Routes } from '@angular/router';

import { authGuard } from '../../core/guards/auth.guard';
import { ProductForm } from './product-form/product-form';
import { ProductListComponent } from './product-list/product-list';


export const productRoutes: Routes = [
  {
    path: '',
    component: ProductListComponent,
    canActivate: [authGuard]
  },
  {
    path: 'add',
    component: ProductForm,
    canActivate: [authGuard]
    
  },
  {
    path: 'edit/:id',
    component: ProductForm,
    canActivate: [authGuard]
    
  }
];