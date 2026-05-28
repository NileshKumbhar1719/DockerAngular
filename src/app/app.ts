import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { OrdersComponent } from "../pages/orders/orders";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterOutlet, OrdersComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'DockerAngular';
}
