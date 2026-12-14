import { Injectable, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

/** Matches the <title> in index.html, shown on pages without a route `title`. */
const SITE_TITLE = 'Aryobarzan - Portfolio';

/**
 * Sets the tab title from the route's `title` as "<page> | Aryobarzan". Unlike Angular's default
 * strategy, a route without a title resets to SITE_TITLE instead of keeping the previous page's.
 */
@Injectable({ providedIn: 'root' })
export class PageTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const page = this.buildTitle(snapshot);
    this.title.setTitle(page ? `${page} | Aryobarzan` : SITE_TITLE);
  }
}
