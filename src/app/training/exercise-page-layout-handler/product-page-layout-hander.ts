// src/app/spartacus/layout/product-page-layout.handler.ts
import { inject, Injectable } from '@angular/core';
import { ActiveCartFacade } from '@spartacus/cart/base/root';
import { PageLayoutHandler } from '@spartacus/storefront';
import { combineLatest, map, Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductPageLayoutHandler implements PageLayoutHandler {
  private activeCartFacade = inject(ActiveCartFacade);
// The handle method is called for every page load, and it can modify the slots based on the current page and section.
  handle(
    slots$: Observable<string[]>,
    pageTemplate?: string,
    section?: string
  ): Observable<string[]> {
    // Target ONLY the Product Details Page 
    if (pageTemplate !== 'ProductDetailsPageTemplate' || section) {
      return slots$;
    }
// Combine the slots with the current cart state to determine if the 'Tabs' slot should be hidden
    return combineLatest([slots$, this.activeCartFacade.getActive()]).pipe(
      map(([slots, cart]) => {
        const hasItems = (cart?.totalItems ?? 0) > 0;

        // As soon as the user adds an item to the cart, hide the 'Tabs' slot on this product page
        if (hasItems) {
          return slots.filter((slot) => slot !== 'Tabs');
        }
        return slots;
      })
    );
  }
}
