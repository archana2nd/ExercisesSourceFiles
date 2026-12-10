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
