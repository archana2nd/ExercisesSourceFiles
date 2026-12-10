# Exercise: Call a new OCC endpoint

**Goal:** Load the product catalogs from the backend's `/catalogs` endpoint (Spartacus doesn't use it) and show a "Shop by brand" list on the homepage.

## Files you will work on

- **Create** `src/app/training/exercise-occ-endpoint/catalog.model.ts`: the catalog types and the new endpoint name.
- **Create** `src/app/training/exercise-occ-endpoint/catalog.adapter.ts`: what a catalog backend must do.
- **Create** `src/app/training/exercise-occ-endpoint/occ-catalog.adapter.ts`: calls the OCC endpoint.
- **Create** `src/app/training/exercise-occ-endpoint/catalog.connector.ts`: what components use.
- **Create** `src/app/training/exercise-occ-endpoint/shop-by-brand.component.ts`: the "Shop by brand" component.
- **Create** `src/app/training/exercise-occ-endpoint/shop-by-brand.component.html`: the component template.
- **Create** `src/assets/training-styles/exercise-occ-endpoint/shop-by-brand.component.scss`: the component styles.
- **Create** `src/app/training/exercise-occ-endpoint/occ-endpoint.config.ts`: the endpoint, the adapter and the outlet.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Look at the endpoint

With `npm start` running, open http://localhost:4200/occ/v2/electronics-spa/catalogs in the browser.
Find the `Online` catalog version, then the category with `"id" : "brands"`. Its `subcategories` are the brands.

### Step 2: Create the model

Create `catalog.model.ts`:

```ts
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
```

### Step 3: Configure the endpoint

Create `occ-endpoint.config.ts`:

```ts
import { EnvironmentProviders, Provider } from '@angular/core';
import { OccConfig, provideConfig } from '@spartacus/core';
import './catalog.model';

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
];
```

### Step 4: Create the adapter

Create `catalog.adapter.ts`:

```ts
import { Observable } from 'rxjs';
import { Catalog } from './catalog.model';

// What any catalog backend must be able to do
export abstract class CatalogAdapter {
  abstract loadCatalogs(): Observable<Catalog[]>;
}
```

Create `occ-catalog.adapter.ts`:

```ts
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { OccEndpointsService } from '@spartacus/core';
import { map, Observable } from 'rxjs';
import { CatalogAdapter } from './catalog.adapter';
import { Catalog } from './catalog.model';

@Injectable()
export class OccCatalogAdapter implements CatalogAdapter {
  private http = inject(HttpClient);
  private occEndpoints = inject(OccEndpointsService);

  loadCatalogs(): Observable<Catalog[]> {
    // Builds the full URL: <baseUrl>/occ/v2/electronics-spa/catalogs
    const url = this.occEndpoints.buildUrl('catalogs');

    // The backend sends { catalogs: [...] }; we only need the list
    return this.http
      .get<{ catalogs?: Catalog[] }>(url)
      .pipe(map((response) => response.catalogs ?? []));
  }
}
```

In `occ-endpoint.config.ts`, add after the `provideConfig(...)`:

```ts
import { CatalogAdapter } from './catalog.adapter';
import { OccCatalogAdapter } from './occ-catalog.adapter';

  // Use the OCC adapter whenever someone asks for a CatalogAdapter
  { provide: CatalogAdapter, useClass: OccCatalogAdapter },
```

### Step 5: Create the connector

Create `catalog.connector.ts`:

```ts
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CatalogAdapter } from './catalog.adapter';
import { Catalog } from './catalog.model';

// Components use the connector; the connector uses whichever adapter is provided
@Injectable({ providedIn: 'root' })
export class CatalogConnector {
  private adapter = inject(CatalogAdapter);

  getCatalogs(): Observable<Catalog[]> {
    return this.adapter.loadCatalogs();
  }
}
```

### Step 6: Create the "Shop by brand" component

Create `shop-by-brand.component.ts`:

```ts
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { UrlPipe } from '@spartacus/core';
import { map } from 'rxjs';
import { CatalogConnector } from './catalog.connector';
import { CatalogCategory } from './catalog.model';

@Component({
  selector: 'app-shop-by-brand',
  imports: [RouterLink, UrlPipe],
  templateUrl: './shop-by-brand.component.html',
  styleUrl: '../../../assets/training-styles/exercise-occ-endpoint/shop-by-brand.component.scss',
})
export class ShopByBrandComponent {
  private catalogConnector = inject(CatalogConnector);

  // Online version -> "brands" category -> its subcategories are the brands
  protected brands = toSignal(
    this.catalogConnector.getCatalogs().pipe(
      map((catalogs) => {
        const online = catalogs[0]?.catalogVersions?.find((version) => version.id === 'Online');
        const brands = online?.categories?.find((category) => category.id === 'brands');
        return brands?.subcategories ?? [];
      }),
    ),
    { initialValue: [] as CatalogCategory[] },
  );
}
```

Create `shop-by-brand.component.html`:

```html
@if (brands().length) {
  <section class="shop-by-brand">
    <h3>Shop by brand</h3>
    <ul>
      @for (brand of brands(); track brand.id) {
        <li>
          <a [routerLink]="{ cxRoute: 'brand', params: { brandName: brand.name, brandCode: brand.id } } | cxUrl">
            {{ brand.name }}
          </a>
        </li>
      }
    </ul>
  </section>
}
```

Create `src/assets/training-styles/exercise-occ-endpoint/shop-by-brand.component.scss`:

```scss
.shop-by-brand {
  margin: 2rem 0;
  text-align: center;

  ul {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
    padding: 0;
    list-style: none;
  }

  a {
    display: inline-block;
    padding: 0.4rem 1rem;
    border: 1px solid var(--cx-color-light);
    border-radius: 2rem;
    color: var(--cx-color-text);
    text-decoration: none;

    &:hover {
      border-color: var(--cx-color-primary);
      color: var(--cx-color-primary);
    }
  }
}
```

In `occ-endpoint.config.ts`, add the outlet at the end of the list:

```ts
import { OutletPosition, provideOutlet } from '@spartacus/storefront';
import { ShopByBrandComponent } from './shop-by-brand.component';

  // "Shop by brand" after the homepage's first slot
  provideOutlet({
    id: 'Section1',
    position: OutletPosition.AFTER,
    component: ShopByBrandComponent,
  }),
```

### Step 7: Turn the exercise on

In `custom-config.ts`:

```ts
import { exerciseOccEndpoint } from './exercise-occ-endpoint/occ-endpoint.config';

  // OCC & normalizers
  ...exerciseOccEndpoint,
```

### Step 8: Check your result

1. Open http://localhost:4200. "Shop by brand" appears with 16 brands (HP, Toshiba, Sony, Canon, ...).
2. In the DevTools Network tab, there is a request to `catalogs`.
3. Click "Canon". The Canon brand page opens with Canon products.
