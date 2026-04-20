import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, RouterLinkActive, RouterLink, Router } from '@angular/router';
import { ProductList } from './components/product-list/product-list';
import { ProductCategoryMenu } from "./components/product-category-menu/product-category-menu";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ProductList, RouterLinkWithHref, RouterLinkActive, ProductCategoryMenu],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-ecommerce');
  constructor(private router: Router) { }
  doSearch(keyword: string) {
    this.router.navigateByUrl(`/search/${keyword}`);
  }
}
