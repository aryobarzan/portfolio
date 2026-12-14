import { Routes } from '@angular/router';
import { Dartblock } from './views/projects/dartblock/dartblock-demo/dartblock';
import { WorkExperiences } from './views/experience/work-experiences/work-experiences';
import { ProfilePage } from './views/profile-page/profile-page';
import { YactulPage } from './views/projects/yactul/yactul-page/yactul-page';
import { SketchnotingPage } from './views/projects/sketchnoting/sketchnoting-page/sketchnoting-page';
import { DartblockPage } from './views/projects/dartblock/dartblock-page/dartblock-page';
import { GridlockPage } from './views/projects/gridlock/gridlock-page/gridlock-page';
import { GridLockPrivacyPolicyPage } from './views/projects/gridlock/privacy-policy/privacy-policy';
import { BeaconQPage } from './views/projects/beacon-q/beacon-q-page/beacon-q-page';
import { PublicationsPage } from './views/publications/publications-page/publications-page';
import { ProjectsPage } from './views/projects/projects-page/projects-page';
import { KittyBotPage } from './views/projects/kitty-bot/kitty-bot-page/kitty-bot-page';
import { PhotoClassifierPage } from './views/projects/photo-classifier/photo-classifier-page/photo-classifier-page';
import { ARTICLES } from './core/services/article/articles';
import { Hope4rosioriiPage } from './views/projects/hope4rosiorii/hope4rosiorii-page/hope4rosiorii-page';

// `component` = eager: the component is statically imported above, so it ships in the main bundle.
// `loadComponent` = lazy: a dynamic import() that esbuild splits into its own chunk, fetched on
// first navigation (or in the background, see withPreloading in app.config.ts).
export const routes: Routes = [
  {
    path: '',
    component: ProfilePage,
  },
  {
    path: 'dartblock',
    component: Dartblock,
  },
  { path: 'home', component: ProfilePage },
  { path: 'projects', component: ProjectsPage },
  { path: 'experience', component: WorkExperiences },
  { path: 'publications', component: PublicationsPage },
  // Articles — lazy-loaded, since this list will keep growing and each article
  // page ships its own body content/components that don't need to be in the initial bundle.
  // One route per entry in ARTICLES; `data.article` is bound to the page's `article` input
  // (see withComponentInputBinding in app.config.ts).
  {
    path: 'articles',
    // Lazy: dynamic import() creates a separate chunk, preloaded in the background (see app.config.ts).
    loadComponent: () =>
      import('./views/articles/articles-page/articles-page').then((m) => m.ArticlesPage),
    data: { preload: true },
  },
  ...ARTICLES.map((article) => ({
    path: `articles/${article.slug}`,
    loadComponent: article.load,
    data: { article },
  })),
  // Projects
  { path: 'projects/hope4rosiorii', component: Hope4rosioriiPage },
  { path: 'projects/gridlock', component: GridlockPage },
  { path: 'projects/photo-classifier', component: PhotoClassifierPage },
  { path: 'projects/beaconq', component: BeaconQPage },
  { path: 'projects/dartblock', component: DartblockPage },
  { path: 'projects/sketchnoting', component: SketchnotingPage },
  { path: 'projects/yactul', component: YactulPage },
  { path: 'projects/kitty-bot', component: KittyBotPage },
  {
    path: 'gridlock/privacy-policy',
    component: GridLockPrivacyPolicyPage,
  },
];
