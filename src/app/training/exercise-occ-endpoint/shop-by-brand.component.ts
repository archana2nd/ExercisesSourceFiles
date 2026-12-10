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
