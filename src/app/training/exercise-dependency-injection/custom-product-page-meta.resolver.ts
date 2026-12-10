import { Injectable } from '@angular/core';
import { ProductPageMetaResolver } from '@spartacus/core';
import { map, Observable } from 'rxjs';

@Injectable()
export class CustomProductPageMetaResolver extends ProductPageMetaResolver {
  override resolveHeading(): Observable<string> {
    return super.resolveHeading().pipe(map((heading) => `Training Store: ${heading}`));
  }
}
