/*import { Component } from "@angular/core";
import { Product } from "../../../core/services/models/product.model";
import { ProductService } from "../../../core/services/product.service";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";

@Component({
  standalone: true,
  selector: 'app-product-list',
  imports:[CommonModule, RouterLink],
  template: `

  <button routerLink="/add">Add</button>

  <table>
    <tr *ngFor="let p of products">
      <td>{{p.name}}</td>
      <td>{{p.price}}</td>
      <td>
        <button (click)="delete(p.id!)">Delete</button>
        <button [routerLink]="['/edit', p.id]">Edit</button>
      </td>
    </tr>
  </table>
  `
})
export class ProductListComponent {
  products: Product[] = [];

  constructor(private service: ProductService) {}

  ngOnInit() {
    this.service.getAll().subscribe(res => this.products = res);
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => this.ngOnInit());
  }
}
  */

import { Component } from "@angular/core";
import { Product } from "../../../core/services/models/product.model";
import { ProductService } from "../../../core/services/product.service";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";

@Component({
  standalone: true,
  selector: 'app-product-list',
  imports:[CommonModule, RouterLink],
  template: `

  <div class="container mt-4">

  <div class="d-flex justify-content-between align-items-center mb-3">
    <h3 class="fw-bold">Product List</h3>
    <button class="btn btn-primary" routerLink="/add">+ Add Product</button>
  </div>

  <table class="table table-bordered table-hover shadow">
    <thead class="table-dark">
      <tr>
        <th>Name</th>
        <th>Price</th>
        <th width="200">Actions</th>
      </tr>
    </thead>

    <tbody>
      <tr *ngFor="let p of products">
        <td>{{p.name}}</td>
        <td>Rs {{p.price | number:'1.0-2'}}</td>
        <td>
          <button class="btn btn-warning btn-sm me-2"
                  [routerLink]="['/edit', p.id]">
            Edit
          </button>

          <button class="btn btn-danger btn-sm"
                  (click)="delete(p.id!)">
            Delete
          </button>
        </td>
      </tr>
    </tbody>
  </table>

</div>

  `
})
export class ProductListComponent {
  products: Product[] = [];

  constructor(private service: ProductService) {}

  ngOnInit() {
    this.service.getAll().subscribe(res => this.products = res);
  }

  delete(id: number) {
    this.service.delete(id).subscribe(() => this.ngOnInit());
  }
}
  