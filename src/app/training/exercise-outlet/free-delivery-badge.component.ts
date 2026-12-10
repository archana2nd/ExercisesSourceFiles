import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Product } from '@spartacus/core';
import { OutletContextData } from '@spartacus/storefront';

const FREE_DELIVERY_FROM = 50;

@Component({
  selector: 'app-free-delivery-badge',
  templateUrl: './free-delivery-badge.component.html',
  styleUrl: '../../../assets/training-styles/exercise-outlet/free-delivery-badge.component.scss',
})
export class FreeDeliveryBadgeComponent {
  // 1. Get the product from the PDP.PRICE outlet
  private outlet = inject<OutletContextData<{ product: Product }>>(OutletContextData);
  private context = toSignal(this.outlet.context$);

  // 2. Read the product price
  protected price = computed(() => this.context()?.product?.price);

  // 3. Amount missing for free delivery (undefined = no price, 0 = free delivery)
  protected missing = computed(() => {
    const value = this.price()?.value;
    // no price -> undefined, price below 50 -> 50 - price, price 50 or more -> 0
    return value === undefined ? undefined : Math.max(0, FREE_DELIVERY_FROM - value);
  });
}
