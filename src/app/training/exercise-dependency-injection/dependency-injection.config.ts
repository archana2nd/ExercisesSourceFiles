import { Provider } from '@angular/core';
import { ProductPageMetaResolver, provideConfig } from '@spartacus/core';
import { OutletPosition, provideOutlet, ViewConfig } from '@spartacus/storefront';
import { CustomGlobalMessageComponent } from './custom-global-message.component';
import { CustomProductPageMetaResolver } from './custom-product-page-meta.resolver';
import { ProductDiPanelComponent } from './product-di-panel.component';

//  use built-in services
export const exerciseUseServices: Provider[] = [
  provideOutlet({
    id: 'ProductAddToCartComponent',
    position: OutletPosition.AFTER,
    component: ProductDiPanelComponent,
  }),
  // Two-line global message: replaces cx-global-message (end of cx-header outlet)
  provideOutlet({
    id: 'cx-header',
    position: OutletPosition.AFTER,
    component: CustomGlobalMessageComponent,
  }),
];

// override a Spartacus service and configuration
export const exerciseDiConcepts: Provider[] = [
  // Spartacus gets custom services when it asks for its own
  { provide: ProductPageMetaResolver, useClass: CustomProductPageMetaResolver },
  // A configuration value, merged with the Spartacus defaults
  provideConfig(<ViewConfig>{ view: { defaultPageSize: 3 } }),
];
