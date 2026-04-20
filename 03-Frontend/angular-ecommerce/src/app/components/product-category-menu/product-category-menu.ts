import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProductCategory } from '../../common/product-category';
import { ProductService } from '../../services/product.service';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-product-category-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './product-category-menu.html',
  styleUrl: './product-category-menu.css',
})
export class ProductCategoryMenu implements OnInit {

  productCategories: ProductCategory[] = [];


  constructor(private productservice: ProductService, private cdr: ChangeDetectorRef) {
  }




  ngOnInit(): void {
    this.listProductCategories();




  }
  listProductCategories() {
    this.productservice.getProductCategories().subscribe(
      data => {
        console.log("Truck arrived with categories:", data);
        this.productCategories = data;
        this.cdr.detectChanges(); // Force DOM refresh!
      }
    );
  }
}

