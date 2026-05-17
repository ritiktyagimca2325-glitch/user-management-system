import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from './models/product.model'

@Injectable({ providedIn: 'root' })
export class ProductService {

  private api = 'http://localhost:5189/api/product';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get<Product[]>(this.api);
  }

  getById(id: number) {
    return this.http.get<Product>(`${this.api}/${id}`);
  }

  create(product: Product) {
    return this.http.post(this.api, product);
  }

  update(id: number, product: Product) {
    return this.http.put(`${this.api}/${id}`, product);
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}