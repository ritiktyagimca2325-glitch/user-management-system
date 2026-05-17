import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../../core/services/product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-search',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './product-search.html'
})
export class ProductSearch
{

  id!: number;
  product: any = null;

  constructor(private service: ProductService) {}

  search() {
    if (!this.id) return;

    this.service.getById(this.id).subscribe({
      next: (res) => this.product = res,
      error: () => {
        alert('Product not found');
        this.product = null;
      }
    });
  }
}