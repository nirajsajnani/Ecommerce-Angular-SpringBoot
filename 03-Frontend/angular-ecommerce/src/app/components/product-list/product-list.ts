import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../common/product';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, RouterLink, RouterLinkActive, NgbPaginationModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {

  currentCategoryName: string = "";

  products: Product[] = [];
  currentCategoryId: number = 1;
  thepagenumber: number = 1;
  thepagesize: number = 5;
  totalelements: number = 50;

  constructor(private productService: ProductService, private route: ActivatedRoute,
    private cdr: ChangeDetectorRef) {

  }




  ngOnInit(): void {
    this.route.paramMap.subscribe(() => {
      this.Listproducts();
    });
  }


  updatePageSize(pagesize: String) {
    this.thepagesize = +pagesize;
    this.thepagenumber = 1;
    this.Listproducts();
  }




  Listproducts() {

    const hasCategoryid: boolean = this.route.snapshot.paramMap.has('id');
    const haskeyword: boolean = this.route.snapshot.paramMap.has('keyword');

    if (haskeyword) {
      const currentkeyword = this.route.snapshot.paramMap.get('keyword');

      this.productService.searchByKeyword(currentkeyword).subscribe(

        (data) => {
          this.products = data;
          this.cdr.detectChanges(); // <-- WAKE UP THE DOM!
        }
      );
    }

    else {

      if (hasCategoryid) {
        this.currentCategoryId = +this.route.snapshot.paramMap.get('id')!;
        this.currentCategoryName = this.route.snapshot.paramMap.get('name')!;
      }
      else {
        this.currentCategoryId = 1;
        this.currentCategoryName = "Books";
      }
      this.productService.getProductList(this.currentCategoryId, this.thepagenumber - 1, this.thepagesize).subscribe(
        (data) => {
          this.products = data._embedded.products;
          this.thepagenumber = data.page.number + 1;
          this.thepagesize = data.page.size;
          this.totalelements = data.page.totalElements;
          this.cdr.detectChanges();
        },
        (error) => {
          console.error("CRASH! HTTP Request Failed:", error);
        }
      );
    }
  }


}
