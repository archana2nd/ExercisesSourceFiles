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
