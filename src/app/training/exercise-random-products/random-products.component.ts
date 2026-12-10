import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import {
  GlobalMessageService,
  GlobalMessageType,
  Product,
  ProductSearchConnector,
  UrlPipe,
} from '@spartacus/core';
import { MediaComponent, SpinnerComponent } from '@spartacus/storefront';

const SEARCH_QUERY = 'camera';
const NUMBER_OF_PRODUCTS = 4;

@Component({
  selector: 'app-random-products',
  imports: [RouterLink, UrlPipe, MediaComponent, SpinnerComponent],
  templateUrl: './random-products.component.html',
  styleUrl: '../../../assets/training-styles/exercise-random-products/random-products.component.scss',
})
export class RandomProductsComponent {
  private productSearch = inject(ProductSearchConnector);
  private globalMessage = inject(GlobalMessageService);
  private activeCart = inject(ActiveCartFacade);

  protected loading = signal(false); // loading signal
  protected products = signal<Product[]>([]); // products signal to hold the list of products

  addToCart(product: Product): void {
    this.activeCart.addEntry(product.code!, 1); // add product to cart
  }

  find(): void {
    this.loading.set(true);
    this.productSearch.search(SEARCH_QUERY, { pageSize: 50 }) 
    .subscribe({
      next: (page) => this.products.set(pickRandom(page.products ?? [], NUMBER_OF_PRODUCTS)), 
      error: () => {
        this.loading.set(false);
        this.globalMessage.add('Could not load products. Please try again.', GlobalMessageType.MSG_TYPE_ERROR);
      },
      complete: () => this.loading.set(false),
    });
  }
}

function pickRandom<T>(items: T[], count: number): T[] {
  return [...items].sort(() => Math.random() - 0.5).slice(0, count); // shuffle and pick the first 'count' items
}
