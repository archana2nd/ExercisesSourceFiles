import { Provider } from '@angular/core';
import { PAGE_LAYOUT_HANDLER } from '@spartacus/storefront';
import { ProductPageLayoutHandler } from './product-page-layout-hander';

export const productPageLayoutHandler: Provider[] = [
  {
    provide: PAGE_LAYOUT_HANDLER,
    useExisting: ProductPageLayoutHandler,
    multi: true,
  },
];
