import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import {
  PreloadAllModules,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withPreloading,
  withViewTransitions,
} from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      // Fetch the lazy-loaded article chunks in the background once the first page is up, so
      // opening Articles doesn't wait on a main -> route chunk -> shared chunk request chain.
      withPreloading(PreloadAllModules),
      // Binds route data/params to routed components' inputs (used to hand each article page its entry).
      withComponentInputBinding(),
      withViewTransitions(),
    ),
  ],
};
