import { Routes } from '@angular/router';

export const routes: Routes = [

  // 🔥 Lazy load Product Module
  {
    path: '',
    loadChildren: () =>
      import('./features/product/product.routes')
        .then(m => m.productRoutes)
  },

  // 🔥 Lazy load Auth Module
  {
    path: '',
    loadChildren: () =>
      import('./features/auth/auth.routes')
        .then(m => m.authRoutes)
  }
];