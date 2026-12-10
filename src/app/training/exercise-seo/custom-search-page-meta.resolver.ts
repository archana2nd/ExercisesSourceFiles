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
