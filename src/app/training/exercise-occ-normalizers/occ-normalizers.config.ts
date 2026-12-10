import { EnvironmentProviders, Provider } from '@angular/core';
import { OccConfig, PRODUCT_NORMALIZER, provideConfig } from '@spartacus/core';
import { OutletPosition, ProductDetailOutlets, provideOutlet } from '@spartacus/storefront';
import { LowStockNormalizer } from './low-stock.normalizer';
import { ProductUnitInfoComponent } from './product-unit-info.component';

export const exerciseOccNormalizers: (Provider | EnvironmentProviders)[] = [
  // Ask the backend for sapUnit(name) 
  provideConfig(<OccConfig>{
    backend: {
      occ: {
        endpoints: {
          product: {
            details:
              'products/${productCode}?fields=DEFAULT,averageRating,images(FULL),classifications,manufacturer,numberOfReviews,categories(FULL),baseOptions,baseProduct,variantOptions,variantType,availableForPickup,sapUnit(name)',
          },
        },
      },
    },
  }),
  // "Sold per" and "Only a few left!" after the price
  provideOutlet({
    id: ProductDetailOutlets.PRICE,
    position: OutletPosition.AFTER,
    component: ProductUnitInfoComponent,
  }),
  // Add our normalizer to the Spartacus product normalizers
  { provide: PRODUCT_NORMALIZER, useExisting: LowStockNormalizer, multi: true },
];
