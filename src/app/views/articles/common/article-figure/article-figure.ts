import { Component, computed, inject, input } from '@angular/core';
import { CloudinaryPipe } from '../../../../core/pipes/cloudinary.pipe';
import { ArticleLightboxService } from '../../../../core/services/article/article-lightbox.service';

@Component({
  selector: 'app-article-figure',
  templateUrl: './article-figure.html',
  styleUrl: './article-figure.css',
  imports: [CloudinaryPipe],
})
export class ArticleFigure {
  src = input.required<string>();
  alt = input.required<string>();
  caption = input<string>();
  /**
   * Shows a small thumbnail that opens the article's lightbox when tapped. Ignored outside an
   * ArticlePage (no lightbox to open), where the image is shown full-size instead.
   */
  expandable = input(false);
  /** Intrinsic size of the image; lets the browser reserve its space before it loads (avoids layout shift). */
  width = input<number>();
  height = input<number>();

  private readonly lightbox = inject(ArticleLightboxService, { optional: true });

  protected readonly canExpand = computed(() => this.expandable() && this.lightbox !== null);

  // Small images are shown as a thumbnail, so there is no point downloading the full-size version.
  protected readonly thumbWidth = computed(() => (this.canExpand() ? 480 : 1200));

  open(): void {
    this.lightbox?.open({ src: this.src(), alt: this.alt(), caption: this.caption() });
  }
}
