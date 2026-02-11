import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private url = 'http://localhost:3000/products';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url);
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.url}/${id}`);
  }

  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.url, product);
  }

  updateProduct(id: number, product: Product): Observable<Product> {
    const urlUpdate = `${this.url}/${id}`;
    return this.http.put<Product>(urlUpdate, product);
  }

  deleteProduct(id: number): Observable<void> {
    const urlDelete = `${this.url}/${id}`;
    return this.http.delete<void>(urlDelete);
  }
}
