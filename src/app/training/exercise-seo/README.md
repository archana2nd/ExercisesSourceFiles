# Exercise: SEO with a page meta resolver

**Goal:** Give the search results page its own browser tab title, a meta description and a robots tag, and check them in the page `<head>`.

## Files you will work on

- **Create** `src/app/training/exercise-seo/custom-search-page-meta.resolver.ts`: the extended resolver.
- **Create** `src/app/training/exercise-seo/seo.config.ts`: replace the OOTB resolver.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: Extend the search page resolver

Create `custom-search-page-meta.resolver.ts`:

```ts
import { Injectable } from '@angular/core';
import { PageDescriptionResolver, PageRobotsMeta, SearchPageMetaResolver } from '@spartacus/core';
import { combineLatest, map, Observable, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CustomSearchPageMetaResolver extends SearchPageMetaResolver implements PageDescriptionResolver {
  // 1. Browser tab: keep the OOTB title and add the store name
  override resolveTitle(): Observable<string> {
    return super.resolveTitle().pipe(map((title) => `${title} | My Store`));
  }

  // 2. <meta name="description">: the search page has none OOTB
  resolveDescription(): Observable<string> {
    return combineLatest([this.total$, this.query$]).pipe(
      map(([total, query]) => `Shop ${total} products for "${query}" at My Store.`),
    );
  }

  // 3. <meta name="robots">: keep search results out of Google, but follow their links
  override resolveRobots(): Observable<PageRobotsMeta[]> {
    return of([PageRobotsMeta.NOINDEX, PageRobotsMeta.FOLLOW]);
  }
}
```

### Step 2: Replace the OOTB resolver

Create `seo.config.ts`:

```ts
import { Provider } from '@angular/core';
import { SearchPageMetaResolver } from '@spartacus/core';
import { CustomSearchPageMetaResolver } from './custom-search-page-meta.resolver';

export const exerciseSeo: Provider[] = [
  // Spartacus gets our resolver when it asks for the search page resolver
  { provide: SearchPageMetaResolver, useExisting: CustomSearchPageMetaResolver },
];
```

### Step 3: Turn the exercise on

In `custom-config.ts`, import `exerciseSeo` and add it to `customConfigProviders`:

```ts
import { exerciseSeo } from './exercise-seo/seo.config';

export const customConfigProviders: Provider[] = [
  // ...
  ...exerciseSeo,
];
```

### Step 4: Check your result

1. Open http://localhost:4200/search/camera. The browser tab ends with "| My Store".
2. Open DevTools > **Elements** and expand `<head>`. You see:
   - `<meta name="description" content="Shop … products for &quot;camera&quot; at My Store.">`
   - `<meta name="robots" content="NOINDEX, FOLLOW">`
3. Open a product page. Its robots tag has no `NOINDEX`: only the search page changed.
4. On the search page, press **Ctrl+U** (View page source). None of these tags are there, because the browser built them with JavaScript. A search engine that does not run JavaScript would not see them. That is what SSR solves.
