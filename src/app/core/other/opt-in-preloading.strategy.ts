import { Injectable } from '@angular/core';
import { PreloadingStrategy, Route } from '@angular/router';
import { Observable, of } from 'rxjs';

/**
 * Preloads a lazy route in the background only if it opts in with `data: { preload: true }`.
 * Unlike PreloadAllModules, the cost doesn't grow with every lazy route added (e.g. one per
 * article); routes that don't opt in load on first navigation or on intent (see ArticleCard).
 */
@Injectable({ providedIn: 'root' })
export class OptInPreloadingStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<unknown>): Observable<unknown> {
    return route.data?.['preload'] === true ? load() : of(null);
  }
}
