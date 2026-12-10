import { AsyncPipe } from '@angular/common';
import { Component } from '@angular/core';
import { TranslatePipe } from '@spartacus/core';
import { ProductIntroComponent, StarRatingComponent } from '@spartacus/storefront';

const BESTSELLER_RATING = 4.5;

// Extends the OOTB component: product$ and showReviews() are inherited.
// The selector stays 'cx-product-intro' so the OOTB styles still apply.
@Component({
  selector: 'cx-product-intro',
  imports: [AsyncPipe, TranslatePipe, StarRatingComponent],
  templateUrl: './custom-product-intro.component.html',
  styleUrl: '../../../assets/training-styles/exercise-extending/custom-product-intro.component.scss',
})
export class CustomProductIntroComponent extends ProductIntroComponent {
  protected readonly bestsellerRating = BESTSELLER_RATING;
}
