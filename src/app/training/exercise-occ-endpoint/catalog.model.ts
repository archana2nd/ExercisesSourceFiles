import { OccEndpoint } from '@spartacus/core';

// What the /catalogs endpoint sends back
export interface CatalogCategory {
  id: string;
  name?: string;
  url?: string;
  subcategories?: CatalogCategory[];
}

export interface CatalogVersion {
  id: string; // 'Staged' or 'Online'
  url?: string;
  categories?: CatalogCategory[];
}

export interface Catalog {
  id: string;
  name?: string;
  url?: string;
  catalogVersions?: CatalogVersion[];
}

// Add our endpoint to the Spartacus OCC endpoints type
declare module '@spartacus/core' {
  interface OccEndpoints {
    catalogs?: string | OccEndpoint;
  }
}
