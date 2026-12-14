import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Article } from '../../../../core/services/article/article';

@Component({
  selector: 'app-article-card',
  imports: [RouterLink],
  templateUrl: './article-card.html',
  styleUrl: './article-card.css',
  host: {
    '(pointerenter)': 'prefetch()',
    '(focusin)': 'prefetch()',
  },
})
export class ArticleCard {
  article = input.required<Article>();
  index = input.required<number>();

  private prefetched = false;

  /**
   * Starts downloading the article's chunk as soon as the reader shows intent (hover, or focus
   * when tabbing), so it's usually ready by the click. The router's later call to the same
   * `load()` resolves from the browser's module cache.
   */
  protected prefetch(): void {
    if (this.prefetched) return;
    this.prefetched = true;
    // On failure (e.g. offline), let the router retry on navigation and surface the error then.
    this.article()
      .load()
      .catch(() => (this.prefetched = false));
  }
}
