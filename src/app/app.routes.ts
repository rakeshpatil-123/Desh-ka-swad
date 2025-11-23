import { Routes } from '@angular/router';
import { CityRestaurantComponent } from './components/city-restaurant/city-restaurant.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  {
    path: 'restaurants/:city',
    loadComponent: () =>
      import('./components/restaurant-list/restaurant-list.component').then(
        (m) => m.RestaurantListComponent
      ),
  },

  { path: 'add-restaurants', component: CityRestaurantComponent },

  { path: '**', redirectTo: 'home' },
];
