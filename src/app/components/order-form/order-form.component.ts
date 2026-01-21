import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './order-form.component.html',
  styleUrls: ['./order-form.component.css']
})
export class OrderFormComponent implements OnInit {
  orderForm!: FormGroup;
  cartItems: any[] = [];
  totalPrice: number = 0;

  constructor(private fb: FormBuilder, private cartService: CartService) {}

  ngOnInit(): void {
    // Get data from the service
    this.cartItems = this.cartService.getItems();
    this.totalPrice = this.cartService.getTotalPrice();

    // Initialize the Reactive Form with Validations
    this.orderForm = this.fb.group({
      customerName: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', [Validators.required]]
    });
  }

  submitOrder() {
    if (this.orderForm.valid) {
      console.log('Order Details:', this.orderForm.value);
      alert('Order placed successfully for ' + this.orderForm.value.customerName);
      this.cartService.clearCart(); // Reset the cart in the service
    } else {
      alert('Please fill in all fields correctly.');
    }
  }
}
