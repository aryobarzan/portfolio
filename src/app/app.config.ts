import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import {
  TitleStrategy,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withPreloading,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';
import { OptInPreloadingStrategy } from './core/other/opt-in-preloading.strategy';
import { PageTitleStrategy } from './core/other/page-title.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      // Fetch lazy routes marked `data: { preload: true }` (the article list) in the background once
      // the first page is up, so opening them doesn't wait on a main -> route chunk -> shared chunk
      // request chain. Individual articles are fetched on intent instead (see ArticleCard).
      withPreloading(OptInPreloadingStrategy),
      // Binds route data/params to routed components' inputs (used to hand each article page its entry).
      withComponentInputBinding(),
      withViewTransitions(),
    ),
    // Tab titles from each route's `title` (see app.routes.ts).
    { provide: TitleStrategy, useClass: PageTitleStrategy },
  ],
};
