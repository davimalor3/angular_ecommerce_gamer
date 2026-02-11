import { Component, OnInit } from '@angular/core';
import { ProductService } from 'src/app/services/product.service';
import { Router } from '@angular/router';
// imports formsReactive
import { FormGroup, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-product',
  templateUrl: './create-product.component.html',
  styleUrls: ['./create-product.component.css'],
})
export class CreateProductComponent implements OnInit {
  productForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.productForm = this.fb.group({
      // validações de campos no front end
      name: ['', [Validators.required, Validators.minLength(3)]],
      image: '',
      price: [null, [Validators.required, Validators.min(1)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
    });
  }

  create(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }

    // criação do produto realizado pelo medoto createProduct do service
    this.productService.createProduct(this.productForm.value).subscribe({
      next: () => {
        alert('Produto cadastrado com sucesso!');

        // redireciona para home
        this.router.navigate(['/home']);
      },
    });
  }
}
