import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UrlModule } from '@spartacus/core';
import { OutletPosition, OutletRefModule } from '@spartacus/storefront';

// Contains only outlet templates. It is placed once in app.component.html,
// so the templates are available on every page.
@Component({
  selector: 'app-custom-home-links',
  standalone: true,
  imports: [RouterLink, UrlModule, OutletRefModule],
  template: `
    <!-- Homepage: links after the first section -->
    <ng-template cxOutletRef="Section1" [cxOutletPos]="position.AFTER">
      <div class="container my-4 d-flex">
        <!-- Only code: /p/300938 -->
        <a
          class="btn btn-primary mr-3"
          [routerLink]="{ cxRoute: 'product', params: { code: '300938' } } | cxUrl"
        >
          Camera (code only)
        </a>

        <!-- Code and manufacturer: /shop/HP/300938 -->
        <a
          class="btn btn-primary mr-3"
          [routerLink]="{ cxRoute: 'product', params: { code: '300938', manufacturer: 'HP' } } | cxUrl"
        >
          Camera (code + brand)
        </a>

        <!-- Category link: /category/575 -->
        <a
          class="btn btn-outline-secondary"
          [routerLink]="{ cxRoute: 'category', params: { code: '575' } } | cxUrl"
        >
          Browse Digital Compacts
        </a>
      </div>
    </ng-template>

    <!-- Demo 1: cxOutletRef before and after the product summary -->
    <ng-template cxOutletRef="ProductSummaryComponent" [cxOutletPos]="position.BEFORE">
      <p>2-year warranty included</p>
    </ng-template>

    <ng-template cxOutletRef="ProductSummaryComponent" [cxOutletPos]="position.AFTER">
      <p>30-day return policy</p>
    </ng-template>

    <!-- Demo 2: let-model gives the outlet context -->
    <ng-template cxOutletRef="PDP.PRICE" [cxOutletPos]="position.AFTER" let-model>
      @if (model?.product?.stock?.stockLevel < 10) {
        <p>Hurry, low stock!</p>
      } @else {
        <p>Stock fine</p>
      }

      <!-- Demo 3: link built with paramsMapping (routing.config.ts) -->
      @if (model?.product; as product) {
        <a [routerLink]="{ cxRoute: 'product', params: product } | cxUrl">
          Link to this {{ product.manufacturer }} product
        </a>
      }
    </ng-template>
  `,
})
export class CustomHomeLinksComponent {
  // Makes the OutletPosition enum available in the template
  protected readonly position = OutletPosition;
}
