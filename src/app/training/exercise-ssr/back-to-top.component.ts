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
