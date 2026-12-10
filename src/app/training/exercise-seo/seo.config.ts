import { Provider } from '@angular/core';
import { SearchPageMetaResolver } from '@spartacus/core';
import { CustomSearchPageMetaResolver } from './custom-search-page-meta.resolver';

export const exerciseSeo: Provider[] = [
  // Spartacus gets our resolver when it asks for the search page resolver
  { provide: SearchPageMetaResolver, useExisting: CustomSearchPageMetaResolver },
];
