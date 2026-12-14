import { Injectable, computed, signal } from '@angular/core';

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

/**
 * Scoped (not root-provided) per article page — see ArticlePage's `providers`, which also renders
 * the single <dialog app-article-lightbox> that displays this state. Any component in the article
 * (a figure, a slider, ...) opens it with one image or a whole set to page through.
 *
 * The dialog attaches itself here and is shown/hidden directly from open()/close() rather than
 * from an effect: showModal() then runs inside the triggering click, and the app avoids pulling
 * the effect/query runtime into its initial bundle for one element.
 */
@Injectable()
export class ArticleLightboxService {
  private readonly _images = signal<readonly LightboxImage[]>([]);
  private readonly _index = signal(0);
  private dialog: HTMLDialogElement | null = null;

  readonly index = this._index.asReadonly();
  readonly count = computed(() => this._images().length);
  readonly isOpen = computed(() => this.count() > 0);
  readonly hasMultiple = computed(() => this.count() > 1);
  readonly current = computed<LightboxImage | undefined>(() => this._images()[this._index()]);

  /** Called by ArticleLightbox for its host <dialog>; pass null when it is destroyed. */
  attach(dialog: HTMLDialogElement | null): void {
    this.dialog = dialog;
  }

  open(images: LightboxImage | readonly LightboxImage[], index = 0): void {
    const list = Array.isArray(images) ? images : [images as LightboxImage];
    if (list.length === 0) return;
    this._images.set(list);
    this._index.set(Math.min(Math.max(index, 0), list.length - 1));
    if (this.dialog && !this.dialog.open) this.dialog.showModal();
  }

  /** Safe to call repeatedly: the dialog's own `close` event calls it again after Escape. */
  close(): void {
    this._images.set([]);
    this._index.set(0);
    if (this.dialog?.open) this.dialog.close();
  }

  next(): void {
    this.step(1);
  }

  prev(): void {
    this.step(-1);
  }

  /** Wraps around at either end. */
  private step(delta: number): void {
    const count = this.count();
    if (count < 2) return;
    this._index.update((index) => (index + delta + count) % count);
  }
}
