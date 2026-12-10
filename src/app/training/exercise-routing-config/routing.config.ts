import { Provider } from '@angular/core';
import { ROUTES } from '@angular/router';
import { provideConfig, RoutingConfig } from '@spartacus/core';
import { CmsPageGuard, PageLayoutComponent } from '@spartacus/storefront';

export const exerciseRouting: Provider[] = [
  provideConfig(<RoutingConfig>{
    routing: {
      routes: {
        product: {
          paths: ['p/:productCode', 'item/:productCode']
        }
      },
    },
  }),
  {
    provide: ROUTES,
    multi: true,
    useValue: [
      {
        path: 'help',
        component: PageLayoutComponent,
        canActivate: [CmsPageGuard],
        data: { pageLabel: '/faq' },
      },
    ],
  },
]
