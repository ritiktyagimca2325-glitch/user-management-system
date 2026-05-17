/*import { FormsModule } from "@angular/forms";
import { Product } from "../../../core/services/models/product.model";
import { Component } from "@angular/core";
import { ProductService } from "../../../core/services/product.service";
import { ActivatedRoute, Router } from "@angular/router";

@Component({
  standalone: true,
  selector: 'app-product-form',
  imports: [FormsModule],
  template: `
  <form (ngSubmit)="save()">
    <input [(ngModel)]="product.name" name="name" placeholder="Name">
    <input [(ngModel)]="product.price" name="price" placeholder="Price">

    <button type="submit">Save</button>
  </form>
  `
})
export class ProductForm {
  product: Product = { name: '', price: 0 };
  id!: number;

  constructor(
    private service: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = +this.route.snapshot.params['id'];

    if (this.id) {
      this.service.getById(this.id)
        .subscribe(res => this.product = res);
    }
  }

  save() {
    if (this.id) {
      this.service.update(this.id, this.product)
        .subscribe(() => this.router.navigate(['/']));
    } else {
      this.service.create(this.product)
        .subscribe(() => this.router.navigate(['/']));
    }
  }
}
  */

import { FormsModule } from "@angular/forms";
import { Product } from "../../../core/services/models/product.model";
import { Component } from "@angular/core";
import { ProductService } from "../../../core/services/product.service";
import { ActivatedRoute, Router } from "@angular/router";

@Component({
  standalone: true,
  selector: 'app-product-form',
  imports: [FormsModule],
  template: `
  <div class="container mt-4">

  <div class="card shadow p-4 col-md-6 mx-auto">
    <h3 class="mb-3 text-center fw-bold">
      {{ id ? 'Edit Product' : 'Add Product' }}
    </h3>

    <form (ngSubmit)="save()">

      <div class="mb-3">
        <label class="form-label">Product Name</label>
        <input type="text"
               class="form-control"
               [(ngModel)]="product.name"
               name="name"
               required>
      </div>

      <div class="mb-3">
        <label class="form-label">Price</label>
        <input type="number"
               class="form-control"
               [(ngModel)]="product.price"
               name="price"
               required>
      </div>

      <div class="d-flex justify-content-between">
        <button class="btn btn-success" type="submit">Save</button>
        <button class="btn btn-secondary" routerLink="/">Cancel</button>
      </div>

    </form>
  </div>

</div>
  `
})
export class ProductForm {
  product: Product = { name: '', price: 0 };
  id!: number;

  constructor(
    private service: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = +this.route.snapshot.params['id'];

    if (this.id) {
      this.service.getById(this.id)
        .subscribe(res => this.product = res);
    }
  }

  save() {
    if (this.id) {
      this.service.update(this.id, this.product)
        .subscribe(() => this.router.navigate(['/']));
    } else {
      this.service.create(this.product)
        .subscribe(() => this.router.navigate(['/']));
    }
  }
}
  