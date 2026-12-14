import { Component, DestroyRef, ElementRef, inject } from '@angular/core';
import { CloudinaryPipe } from '../../../../core/pipes/cloudinary.pipe';
import { ArticleLightboxService } from '../../../../core/services/article/article-lightbox.service';

/**
 * Full-screen image viewer for an article; rendered once by ArticlePage and driven by
 * ArticleLightboxService. The host is a native modal <dialog>, which gives the top layer, a focus
 * trap, an inert page behind it, Escape-to-close and focus restoration on close for free.
 */
@Component({
  selector: 'dialog[app-article-lightbox]',
  imports: [CloudinaryPipe],
  templateUrl: './article-lightbox.html',
  styleUrl: './article-lightbox.css',
  host: {
    'aria-label': 'Image viewer',
    // Also fires on Escape, so the service stays in sync however the dialog is dismissed.
    '(close)': 'lightbox.close()',
    '(click)': 'onClick($event)',
    '(keydown.arrowleft)': 'lightbox.prev()',
    '(keydown.arrowright)': 'lightbox.next()',
  },
})
export class ArticleLightbox {
  protected readonly lightbox = inject(ArticleLightboxService);

  constructor() {
    this.lightbox.attach(inject<ElementRef<HTMLDialogElement>>(ElementRef).nativeElement);
    inject(DestroyRef).onDestroy(() => this.lightbox.attach(null));
  }

  /** Any click outside the controls (backdrop or image) closes, as a zoom-out. */
  protected onClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).closest('button')) return;
    this.lightbox.close();
  }

  protected counter(value: number): string {
    return value.toString().padStart(2, '0');
  }
}
