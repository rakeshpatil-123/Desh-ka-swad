import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AddRestaurantComponent } from "./components/add-restaurant/add-restaurant.component";
import { FlexLayoutModule } from '@angular/flex-layout';
import { OrderComponent } from "./components/order/order.component";
import { CityRestaurantComponent } from "./components/city-restaurant/city-restaurant.component";
import { RestaurantListComponent } from "./components/restaurant-list/restaurant-list.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, AddRestaurantComponent, OrderComponent, CityRestaurantComponent, RestaurantListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
}
