import { Component, signal } from '@angular/core';
import { StorefrontComponent } from '@spartacus/storefront';
import { CustomHomeLinksComponent } from './training/exercise-outlet/custom-pdp-category-links';
import { DemoI18nComponent } from './training/exercise-using-translation/using-translation';

@Component({
  selector: 'app-root',
  imports: [StorefrontComponent, DemoI18nComponent, CustomHomeLinksComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class App {
  protected readonly title = signal('mystore');
}
