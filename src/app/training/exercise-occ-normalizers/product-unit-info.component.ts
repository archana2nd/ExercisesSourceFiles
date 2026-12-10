import { AsyncPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Product } from '@spartacus/core';
import { OutletContextData } from '@spartacus/storefront';
import './product.model';

@Component({
  selector: 'app-product-unit-info',
  imports: [AsyncPipe],
  templateUrl: './product-unit-info.component.html',
  styleUrl: '../../../assets/training-styles/exercise-occ-normalizers/product-unit-info.component.scss',
})
export class ProductUnitInfoComponent {
  private outletContext: OutletContextData<{ product: Product }> = inject(OutletContextData);
  protected context$ = this.outletContext.context$; // context$ is an observable that emits the context data provided by the outlet, which includes the product information.
}
