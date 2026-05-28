import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../services/order';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-orders',
  imports: [CommonModule, FormsModule],
  templateUrl: './orders.html',
  styleUrls: ['./orders.css'],
})
export class OrdersComponent implements OnInit {

  orders: any[] = [];

  pageNumber: number = 1;
  pageSize: number = 50;
  totalOrders: number = 0;
  totalPages: number = 1;
  pages: number[] = [];
  maxPagesToShow: number = 7;
  showAllThreshold: number = 20;
  pageNumberInput: number | null = null;

  constructor(private OrderService: OrderService) { }

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders() {
    this.OrderService.getOrders(this.pageNumber, this.pageSize)
      .subscribe(res => {
        // Support APIs that return either an array or an object with items/totalCount
        if (res && res.items && typeof res.totalCount === 'number') {
          this.orders = res.items;
          this.totalOrders = res.totalCount;
        } else if (Array.isArray(res)) {
          this.orders = res;
          // If API doesn't provide total count we assume only one page for now
          this.totalOrders = res.length;
        } else {
          this.orders = res || [];
          this.totalOrders = Array.isArray(this.orders) ? this.orders.length : 0;
        }

        this.totalPages = Math.max(1, Math.ceil(this.totalOrders / this.pageSize));
        this.pages = this.getPages();
        this.pageNumberInput = null;
      });
  }

  nextPage() {
    if (this.pageNumber < this.totalPages) {
      this.pageNumber++;
      this.loadOrders();
    }
  }

  prevPage() {
    if (this.pageNumber > 1) {
      this.pageNumber--;
      this.loadOrders();
    }
  }

  goToPage(p: number) {
    if (p < 1 || p > this.totalPages || p === this.pageNumber) return;
    this.pageNumber = p;
    this.loadOrders();
  }

  private getPages(): number[] {
    const pages: number[] = [];
    // If total pages are small, show all page buttons; otherwise show a window
    if (this.totalPages <= this.showAllThreshold) {
      for (let i = 1; i <= this.totalPages; i++) pages.push(i);
      return pages;
    }

    const half = Math.floor(this.maxPagesToShow / 2);
    let start = Math.max(1, this.pageNumber - half);
    let end = Math.min(this.totalPages, start + this.maxPagesToShow - 1);
    start = Math.max(1, end - this.maxPagesToShow + 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }
}