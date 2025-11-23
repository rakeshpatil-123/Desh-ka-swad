import { Component } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { MatChipsModule } from '@angular/material/chips';
import { MatCardModule } from '@angular/material/card';
import { FlexLayoutModule } from '@angular/flex-layout';
import { CommonModule } from '@angular/common';
import { RestaurantListComponent } from '../restaurant-list/restaurant-list.component';

@Component({
  selector: 'app-city-restaurant',
  standalone: true,
  imports: [
    CommonModule,
    MatChipsModule,
    MatCardModule,
    FlexLayoutModule,
    RouterOutlet,
    RestaurantListComponent
  ],
  templateUrl: './city-restaurant.component.html',
  styleUrls: ['./city-restaurant.component.scss'] // ✅ Corrected this line
})
export class CityRestaurantComponent {
  cities: string[] = [
    'Ahmedabad', 'Surat', 'Delhi', 'Mumbai', 'Nagpur',
    'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata',
    'Jaipur', 'Lucknow', 'Indore', 'Bhopal', 'Chandigarh',
    'Varanasi', 'Amritsar', 'Coimbatore', 'Thiruvananthapuram', 'Patna',
    'Ranchi', 'Guwahati', 'Mysore', 'Udaipur', 'Agra',
    'Vadodara', 'Visakhapatnam', 'Nashik', 'Aurangabad', 'Jodhpur',
    'Madurai', 'Rajkot', 'Kochi', 'Gwalior', 'Solapur',
    'Dehradun', 'Srinagar', 'Bhubaneswar', 'Durgapur', 'Jamshedpur',
    'Kota', 'Bareilly', 'Moradabad', 'Aligarh', 'Meerut',
    'Siliguri', 'Rourkela', 'Asansol', 'Bhilwara', 'Kalyan',
    'Thane', 'Navi Mumbai', 'Faridabad', 'Ghaziabad', 'Noida',
    'Bikaner', 'Ajmer', 'Jalandhar', 'Amravati', 'Raipur',
    'Kota', 'Dhanbad', 'Bhatinda', 'Sangli', 'Akola',
    'Jammu', 'Shimla', 'Mangalore', 'Kozhikode', 'Tiruchirappalli',
    'Vijayawada', 'Warangal', 'Guntur', 'Nellore', 'Kakinada',
    'Bellary', 'Tumkur', 'Davangere', 'Bijapur', 'Hubli',
  ];

  constructor(private router: Router) {}

  redirectToCity(city: string): void {
    this.router.navigate(['/restaurants', city.toLowerCase()]);
  }
}
