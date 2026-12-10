# Exercise: SSR-safe code

**Goal:** Add a "Back to top" button to every page, written so it also works with server-side rendering (no direct use of `window`).

## Files you will work on

- **Create** `src/app/training/exercise-ssr/back-to-top.component.ts`: the button component.
- **Create** `src/app/training/exercise-ssr/back-to-top.component.html`: the template.
- **Create** `src/assets/training-styles/exercise-ssr/back-to-top.component.scss`: the button style.
- **Create** `src/app/training/exercise-ssr/ssr.config.ts`: the outlet.
- **Edit** `src/app/training/custom-config.ts`: turn the exercise on.

## Steps

### Step 1: See what the server sends today

1. Open http://localhost:4200/product/1934793.
2. Press **Ctrl+U** (View page source). The HTML has an empty `<app-root>`: no product name, no price. Everything you see on the page was built by JavaScript in the browser.

### Step 2: Create the component

Create `back-to-top.component.ts`:

```ts
import { Component, HostListener, inject, signal } from '@angular/core';
import { WindowRef } from '@spartacus/core';

const SHOW_AFTER_PX = 400;

@Component({
  selector: 'app-back-to-top',
  templateUrl: './back-to-top.component.html',
  styleUrl: '../../../assets/training-styles/exercise-ssr/back-to-top.component.scss',
})
export class BackToTopComponent {
  // 1. WindowRef instead of the global window: on the server nativeWindow is undefined
  private winRef = inject(WindowRef);

  protected visible = signal(false);

  // 2. Angular adds this listener only in the browser, so it is SSR-safe
  @HostListener('window:scroll')
  onScroll(): void {
    this.visible.set((this.winRef.nativeWindow?.scrollY ?? 0) > SHOW_AFTER_PX);
  }

  // 3. Only touch the window when we are in the browser
  scrollToTop(): void {
    if (this.winRef.isBrowser()) {
      this.winRef.nativeWindow?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
}
```

### Step 3: Create the template

Create `back-to-top.component.html`:

```html
@if (visible()) {
  <button type="button" class="back-to-top" aria-label="Back to top" (click)="scrollToTop()">↑ Top</button>
}
```

### Step 4: Add the style

Create `src/assets/training-styles/exercise-ssr/back-to-top.component.scss`:

```scss
.back-to-top {
  position: fixed;
  right: 1.5rem;
  bottom: 1.5rem;
  z-index: 100;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 2rem;
  background-color: var(--cx-color-primary);
  color: var(--cx-color-inverse);
  font-weight: var(--cx-font-weight-semi);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
  cursor: pointer;
}
```

### Step 5: Place the button on every page

Create `ssr.config.ts`:

```ts
import { Provider } from '@angular/core';
import { OutletPosition, provideOutlet } from '@spartacus/storefront';
import { BackToTopComponent } from './back-to-top.component';

export const exerciseSsr: Provider[] = [
  // "Back to top" button on every page, after the footer
  provideOutlet({
    id: 'cx-footer',
    position: OutletPosition.AFTER,
    component: BackToTopComponent,
  }),
];
```

### Step 6: Turn the exercise on

In `custom-config.ts`, import `exerciseSsr` and add it to `customConfigProviders`:

```ts
import { exerciseSsr } from './exercise-ssr/ssr.config';

export const customConfigProviders: Provider[] = [
  // ...
  ...exerciseSsr,
];
```

### Step 7: Check your result

1. Open http://localhost:4200/search/camera and scroll down. The "↑ Top" button appears at the bottom right.
2. Click it. The page scrolls back to the top and the button disappears.
3. In `back-to-top.component.ts`, search for `window`. It only appears in `'window:scroll'` and through `winRef`, never as the global `window`, so this code would not crash on an SSR server.
