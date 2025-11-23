import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule, NgIf, NgFor, NgTemplateOutlet } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

interface Restaurant {
  name: string;
  image: string;
  price: string;
  description: string;
  address: string;
  rating: number;
}

@Component({
  selector: 'app-restaurant-list',
  standalone: true,
  templateUrl: './restaurant-list.component.html',
  styleUrls: ['./restaurant-list.component.scss'],
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    NgIf,
    NgFor,
    NgTemplateOutlet,
        MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    MatIconModule,
    MatCardModule
  ]
})
export class RestaurantListComponent implements OnInit {
  city: string = '';
  selectedCity: string = '';
  searchTerm: string = '';
  restaurants: Restaurant[] = [];
  filteredRestaurants: Restaurant[] = [];

  cities: string[] = ['mumbai', 'delhi', 'surat'];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.city = params.get('city') || 'default';
      this.selectedCity = this.city;
      this.loadRestaurants(this.city.toLowerCase());
    });
  }

  loadRestaurants(city: string) {
    const mockRestaurants: Record<string, Restaurant[]> = {
      mumbai: [
        {
          name: 'Spice Villa',
          image: 'https://imgs.search.brave.com/i22qjUZQOzmPwhvsboHWA2Q5myQzLtmL9stTcBq9iY8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAyLzQ4LzM0LzIw/LzM2MF9GXzI0ODM0/MjAzMF84enBrYXBj/WE1uTkVFbzZTa2lE/aXVjbmQxZmhTU3hT/US5qcGc',
          price: '₹250 for two',
          description: 'Authentic Indian flavors with a modern twist.',
          address: 'Andheri West, Mumbai',
          rating: 4.5
        },
        {
          name: 'Bombay Biryani',
          image: '/assets/restaurants/bombay-biryani.jpg',
          price: '₹200 for two',
          description: 'Famous for its Hyderabadi-style biryani.',
          address: 'Bandra, Mumbai',
          rating: 4.0
        }
      ],
      delhi: [
        {
          name: 'Delhi Dhaba',
          image: 'https://example.com/delhi-dhaba.jpg',
          price: '₹180 for two',
          description: 'Desi Punjabi thali and tandoori dishes.',
          address: 'Connaught Place, Delhi',
           rating: 4.5
        },
        {
          name: 'Rajma Rasoi',
          image: '/assets/restaurants/rajma-rasoi.jpg',
          price: '₹150 for two',
          description: 'Simple yet soulful North Indian meals.',
          address: 'Lajpat Nagar, Delhi',
           rating: 4.5
        }
      ],
      surat: [
        {
          name: 'Surti Spice',
          image: 'https://example.com/surti-spice.jpg',
          price: '₹170 for two',
          description: 'Spicy Surti curries and farsan.',
          address: 'Adajan, Surat',
           rating: 4.5
        },
        {
          name: 'Thepla Tales',
          image: 'https://example.com/thepla-tales.jpg',
          price: '₹120 for two',
          description: 'Modern take on Gujarati street food.',
          address: 'City Light, Surat',
           rating: 4.5
        }
      ],
      default: []
    };

    this.restaurants = mockRestaurants[city] || mockRestaurants['default'];
    this.filteredRestaurants = [...this.restaurants];
  }

  filterRestaurants() {
    const search = this.searchTerm.toLowerCase();
    this.filteredRestaurants = this.restaurants.filter(r =>
      r.name.toLowerCase().includes(search) ||
      r.description.toLowerCase().includes(search)
    );
  }

  onCityChange(newCity: string) {
    this.router.navigate(['/restaurants', newCity]);
  }
  getStars(rating: number): string[] {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(i <= rating ? 'star' : 'star_border');
  }
  return stars;
}

}
