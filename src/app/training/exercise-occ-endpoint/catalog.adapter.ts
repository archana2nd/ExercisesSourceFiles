import { Observable } from 'rxjs';
import { Catalog } from './catalog.model';

// What any catalog backend must be able to do
export abstract class CatalogAdapter {
  abstract loadCatalogs(): Observable<Catalog[]>;
}
