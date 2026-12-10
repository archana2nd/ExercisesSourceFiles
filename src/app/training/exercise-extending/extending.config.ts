import { Provider } from '@angular/core';
import { CmsConfig, provideConfig } from '@spartacus/core';
import { LayoutConfig } from '@spartacus/storefront';
import { CustomProductIntroComponent } from './custom-product-intro.component';
import { LimitedAddToCartComponent } from './limited-add-to-cart.component';

export const exerciseExtending: Provider[] = [
  // Use our extended components instead of the OOTB ones
  provideConfig(<CmsConfig>{
    cmsComponents: {
      ProductIntroComponent: { component: CustomProductIntroComponent },
      ProductAddToCartComponent: { component: LimitedAddToCartComponent },
    },
  }),
  // Tabs directly after the product summary
  provideConfig(<LayoutConfig>{
    layoutSlots: {
      ProductDetailsPageTemplate: {
        slots: ['Summary', 'Tabs', 'UpSelling', 'CrossSelling', 'PlaceholderContentSlot'],
      },
    },
  }),
];
