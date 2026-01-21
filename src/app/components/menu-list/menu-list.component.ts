import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Material Imports
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';

// Custom Pipe and Directive
import { FilterPipe } from '../../pipes/filter.pipe';
import { HighlightDirective } from '../../directives/highlight.directive';

// Service and Model
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    FilterPipe,
    HighlightDirective,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule
  ],
  templateUrl: './menu-list.component.html',
  styleUrls: ['./menu-list.component.css']
})
export class MenuListComponent {
  searchText: string = '';

  menuItems = [
    { name: 'Pizza', price: 299, image: 'https://b.zmtcdn.com/data/pictures/chains/6/10506/ce0341e58cf96f163101b4dff77ed938.jpg?fit=around|960:500&crop=960:500;*,*' },
    { name: 'Burger', price: 149, image: 'https://images.unsplash.com/photo-1550547660-d9450f859349' },
    { name: 'Pasta', price: 199, image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e' },
    { name: 'Sandwich', price: 129, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRFzsvSK4TDiwuWdkclNAbFsc1DuCVWEpoUcg&s' },
    { name: 'French Fries', price: 99, image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5' },
    { name: 'Cold Drink', price: 49, image: 'https://images.unsplash.com/photo-1510627498534-cf7e9002facc' }
  ];

  constructor(private cartService: CartService) {}

  addToOrder(item: any) {
    this.cartService.addToCart(item);
    // Optional: You could use MatSnackBar here for a better notification!
    alert(`${item.name} added to your order!`);
  }
}
