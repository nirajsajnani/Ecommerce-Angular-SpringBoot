import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Product } from '../../common/product';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  public productf!: Product;


  constructor(private productservice: ProductService, private route: ActivatedRoute, private cdr: ChangeDetectorRef) {


  }









  ngOnInit(): void {
    this.route.paramMap.subscribe(() => this.getProduct())
  }
  getProduct() {
    const hasid = this.route.snapshot.paramMap.has('id');

    const id = +this.route.snapshot.paramMap.get('id')!

    this.productservice.SearchProductById(id).subscribe(
      (data) => {
        this.productf = data;
        this.cdr.detectChanges();
      }
    )


  }
}
