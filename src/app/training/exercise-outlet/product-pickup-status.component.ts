import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { OccConfig, provideConfig } from '@spartacus/core';
import { CurrentProductService, OutletPosition, provideOutlet } from '@spartacus/storefront';

@Component({
  selector: 'app-product-pickup-status',
  standalone: true,
  template: `
    @if (product(); as prod) {
      <div class="my-3">
        @if (prod.availableForPickup) {
          <span class="badge bg-success p-2">
            ✓ Available for In-Store Pickup
          </span>
        } @else {
          <span class="badge bg-secondary p-2">
            ✗ Online Delivery Only (Not Available for Pickup)
          </span>
        }
      </div>
    }
  `,
})
export class ProductPickupStatusComponent {
  private currentProductService = inject(CurrentProductService);

  product = toSignal(this.currentProductService.getProduct());
}




