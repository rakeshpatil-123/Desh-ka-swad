import { Component } from '@angular/core';
import { MatToolbar } from "@angular/material/toolbar";
import { MatCard, MatCardTitle, MatCardContent, MatCardActions, MatCardModule } from "@angular/material/card";
import { MatFormField, MatFormFieldModule } from "@angular/material/form-field";
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatIconModule } from "@angular/material/icon";
import { FlexLayoutModule } from '@angular/flex-layout';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [MatToolbar, MatCard, MatCardTitle, MatCardContent, MatCardActions, MatFormField, MatCardModule, MatFormFieldModule, FormsModule, CommonModule, MatIconModule, FlexLayoutModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.scss'
})
export class OrderComponent {
searchRestaurant = '';
  searchLocation = '';
cards = [
  {
    title: 'Hyderabadi Biryani',
    subtitle: 'Rice & Meat Dish',
    image: 'https://www.zomato.com/ahmedabad/zeus-a-creative-fleet-restro-chandkheda?zrp_bid=0&zrp_pid=14',
    avatar: 'https://www.zomato.com/ahmedabad/burma-burma-thaltej?zrp_bid=0&zrp_pid=14',
    description: 'Aromatic basmati rice layered with spiced meat, saffron, and fried onions.'
  },
  {
    title: 'Butter Chicken',
    subtitle: 'North Indian',
    image: 'https://www.zomato.com/ahmedabad/burma-burma-thaltej?zrp_bid=0&zrp_pid=14',
    avatar: 'https://www.zomato.com/ahmedabad/burma-burma-thaltej?zrp_bid=0&zrp_pid=14',
    description: 'Creamy tomato-based curry with tender grilled chicken pieces.'
  },
  {
    title: 'Masala Dosa',
    subtitle: 'South Indian',
    image: '/src/assets/masala-dosa.jpeg',
    avatar: '/src/assets/dosa-avatar.jpeg',
    description: 'Crispy rice crepe filled with spiced mashed potatoes, served with chutneys.'
  },
  {
    title: 'Chole Bhature',
    subtitle: 'Punjabi Delight',
    image: '/src/assets/chole-bhature.jpeg',
    avatar: '/src/assets/bhature-avatar.jpeg',
    description: 'Spicy chickpea curry paired with deep-fried fluffy bread.'
  },
  {
    title: 'Pav Bhaji',
    subtitle: 'Mumbai Street Food',
    image: '/src/assets/pav-bhaji.jpeg',
    avatar: '/src/assets/pav-avatar.jpeg',
    description: 'Butter-toasted buns served with spicy mashed vegetable curry.'
  },
  {
    title: 'Paneer Tikka',
    subtitle: 'Tandoori Veg Starter',
    image: '/src/assets/paneer-tikka.jpeg',
    avatar: '/src/assets/paneer-avatar.jpeg',
    description: 'Grilled cottage cheese cubes marinated in yogurt and spices.'
  },
  {
    title: 'Rajma Chawal',
    subtitle: 'Comfort Food',
    image: '/src/assets/rajma-chawal.jpeg',
    avatar: '/src/assets/rajma-avatar.jpeg',
    description: 'Red kidney beans curry served with steamed rice.'
  },
  {
    title: 'Idli Sambar',
    subtitle: 'Healthy Breakfast',
    image: '/src/assets/idli-sambar.jpeg',
    avatar: '/src/assets/idli-avatar.jpeg',
    description: 'Steamed rice cakes served with lentil soup and coconut chutney.'
  },
  {
    title: 'Tandoori Chicken',
    subtitle: 'Grilled Chicken',
    image: '/src/assets/tandoori-chicken.jpeg',
    avatar: '/src/assets/tandoori-avatar.jpeg',
    description: 'Spiced and roasted chicken cooked in a traditional tandoor oven.'
  },
  {
    title: 'Gulab Jamun',
    subtitle: 'Dessert',
    image: '/src/assets/gulab-jamun.jpeg',
    avatar: '/src/assets/gulab-jamun-avatar.jpeg',
    description: 'Deep-fried milk balls soaked in cardamom-infused sugar syrup.'
  }
];


}
