import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Product } from '../common/product';
import { ProductCategory } from '../common/product-category';

@Injectable({
  providedIn: 'root',
})
export class ProductService {



  private baseURL = "http://localhost:8080/api/products"

  private Categoryurl = "http://localhost:8080/api/product-category"




  constructor(private httpClient: HttpClient) {
  }


  getProductList(currentCategoryId: number, thepage: number, pagesize: number): Observable<GetResponseProducts> {
    const Searchurl = `${this.baseURL}/search/findByCategoryId?id=${currentCategoryId}&page=${thepage}&size=${pagesize}`
    return this.httpClient.get<GetResponseProducts>(Searchurl);
  }


  getProductCategories(): Observable<ProductCategory[]> {

    return this.httpClient.get<GetResponseProductCategory>(this.Categoryurl).pipe(map(response => response._embedded["product-category"]));
  }


  searchByKeyword(currentkeyword: string | null): Observable<Product[]> {

    const Searchurl = `${this.baseURL}/search/SearchByKeyword?keyword=${currentkeyword}`

    return this.httpClient.get<GetResponseProducts>(Searchurl).pipe(map(response => response._embedded.products));
  }

  SearchProductById(id: number): Observable<Product> {
    const productUrl = `http://localhost:8080/api/products/${id}`

    return this.httpClient.get<Product>(productUrl);
  }


}


interface GetResponseProducts {
  _embedded: {
    products: Product[];
  },
  page: {
    size: number,
    totalElements: number,
    totalPages: number,
    number: number
  }

}



interface GetResponseProductCategory {
  _embedded: {
    "product-category": ProductCategory[];
  }
}
