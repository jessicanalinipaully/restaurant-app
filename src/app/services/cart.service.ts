import { Injectable } from '@angular/core';
import { MenuItem } from '../models/menu-item';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items: MenuItem[] = [];
  private cartCount = new BehaviorSubject<number>(0);

  cartCount$ = this.cartCount.asObservable();

  addToCart(product: MenuItem) {
    this.items.push(product);
    this.cartCount.next(this.items.length);
  }

  getItems() {
    return this.items;
  }

  getTotalPrice() {
    return this.items.reduce((acc, item) => acc + item.price, 0);
  }

  clearCart() {
    this.items = [];
    this.cartCount.next(0);
    return this.items;
  }
}
