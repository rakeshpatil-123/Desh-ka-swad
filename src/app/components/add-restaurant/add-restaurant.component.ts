import { Component } from '@angular/core';
import {
  MatCardTitle,
  MatCard,
  MatCardContent,
  MatCardActions,
  MatCardSubtitle,
  MatCardModule,
} from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatChipsModule } from '@angular/material/chips';
import { OrderComponent } from "../order/order.component";
import { RouterOutlet } from "@angular/router"; // ✅ Correct way!

@Component({
  selector: 'app-add-restaurant',
  standalone: true,
  imports: [
    MatCardTitle,
    MatCard,
    MatCardContent,
    MatCardActions,
    MatToolbarModule,
    FlexLayoutModule,
    MatChipsModule, // ✅ This is all you need
    MatCardSubtitle,
    MatCardModule,
    OrderComponent,
    RouterOutlet
],
  templateUrl: './add-restaurant.component.html',
  styleUrl: './add-restaurant.component.scss',
})
export class AddRestaurantComponent {

}
