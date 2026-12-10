import { Provider } from '@angular/core';
import { OutletPosition, ProductDetailOutlets, provideOutlet } from '@spartacus/storefront';
import { CustomPromoBannerComponent } from './custom-promo-banner.component';
import { FreeDeliveryBadgeComponent } from './free-delivery-badge.component';
import { ProductPickupStatusComponent } from './product-pickup-status.component';

export const exerciseOutlet: Provider[] = [
  // Attach component to the PDP Add-to-Cart outlet
  provideOutlet({
    id: 'ProductAddToCartComponent',
    position: OutletPosition.AFTER,
    component: ProductPickupStatusComponent,
  }),
  // Free delivery badge after the price (outlet)
  provideOutlet({
    id: ProductDetailOutlets.PRICE,
    position: OutletPosition.AFTER,
    component: FreeDeliveryBadgeComponent,
  }),
  // Custom banner (outlet)
  provideOutlet({
    id: 'Section1',                       // Target CMS slot or outlet reference
    position: OutletPosition.BEFORE,      // Renders above the existing slot content
    component: CustomPromoBannerComponent,
  }),
];
