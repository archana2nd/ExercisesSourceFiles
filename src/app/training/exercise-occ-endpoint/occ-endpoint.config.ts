import { EnvironmentProviders, Provider } from '@angular/core';
import { OccConfig, provideConfig } from '@spartacus/core';
import { OutletPosition, provideOutlet } from '@spartacus/storefront';
import { CatalogAdapter } from './catalog.adapter';
import './catalog.model';
import { OccCatalogAdapter } from './occ-catalog.adapter';
import { ShopByBrandComponent } from './shop-by-brand.component';

export const exerciseOccEndpoint: (Provider | EnvironmentProviders)[] = [
  // The new endpoint: <baseUrl>/occ/v2/<baseSite>/catalogs
  provideConfig(<OccConfig>{
    backend: {
      occ: {
        endpoints: {
          catalogs: 'catalogs',
        },
      },
    },
  }),
  // Use the OCC adapter whenever asks for a CatalogAdapter
  { provide: CatalogAdapter, useClass: OccCatalogAdapter },
  // "Shop by brand" after the homepage's first slot
  provideOutlet({
    id: 'Section1',
    position: OutletPosition.AFTER,
    component: ShopByBrandComponent,
  }),
];
