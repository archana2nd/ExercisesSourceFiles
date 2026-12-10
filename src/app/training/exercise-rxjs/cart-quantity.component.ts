import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import { Product } from '@spartacus/core';
import { CurrentProductService } from '@spartacus/storefront';
import { catchError, distinctUntilChanged, filter, map, of, switchMap, tap, throwError } from 'rxjs';

/*
 * LIVE DEMO: uncomment one step at a time, save, and show the result.
 * Keep the browser console open (F12) for steps 2 to 4.
 * The finished code is in README.md.
 */
@Component({
  selector: 'app-cart-quantity',
  templateUrl: './cart-quantity.component.html',
  styleUrl: '../../../assets/training-styles/exercise-rxjs/cart-quantity.component.scss',
})
export class CartQuantityComponent {
  // ===== STEP 1: the product stream =====
  private currentProductService = inject(CurrentProductService);
  
  private product$ = this.currentProductService.getProduct().pipe(
    tap((product) => console.log('1. raw product emission:', product?.code ?? 'null')),
    filter((product): product is Product => !!product?.code),
    tap((product) => console.log('2. valid product passed filter:', product.code)),
  );

  // // ===== STEP 2 & 3: switch to cart entry, handle errors, extract quantity 
  private activeCart = inject(ActiveCartFacade);
  private quantity$ = this.product$.pipe(
    switchMap((product) => {
      // DEMO: Simulate an API/store error for a specific product code (e.g. '1934793')
      const entry$ =
        product.code === '1934793'
          ? throwError(() => new Error('Simulated cart lookup failure!'))
          : this.activeCart.getEntry(product.code!);

      return entry$.pipe(
        catchError((err) => {
          console.error('⚠️ Caught error in inner stream (recovering with fallback):', err.message);
          return of(undefined); // fallback
        })
      );
    }),
    map((entry) => entry?.quantity ?? 0),
     distinctUntilChanged(), //- step 3
    tap((qty) => console.log('%c2. final quantity:', 'color: green; font-weight: bold', qty)),
  );


  // ===== STEP 1-3: temporary manual subscribe
  // constructor() {
  //  //this.product$.subscribe(); // step 1
  // this.quantity$.subscribe(); // step 2 , step 3: 
  //  ////  this.quantity$.pipe(takeUntilDestroyed()).subscribe(); // old way to avoid memory leaks in a real app
  // }

  // ===== STEP 4: show it on the page with toSignal(),

  protected quantity = toSignal(this.quantity$, { initialValue: 0 });
}
