import { Component, inject } from '@angular/core';
import { Article } from '../../../../core/services/article/article';
import { ArticleService } from '../../../../core/services/article/article.service';
import { ArticleFigure } from '../../common/article-figure/article-figure';
import { ArticlePage } from '../../common/article-page/article-page';
import { ArticleSection } from '../../common/article-section/article-section';
import { ArticleCallout } from '../../common/article-callout/article-callout';
import { ArticleCalloutRow } from '../../common/article-callout-row/article-callout-row';

@Component({
  selector: 'app-beacon-q-study-button-article',
  imports: [ArticlePage, ArticleSection, ArticleFigure, ArticleCallout, ArticleCalloutRow],
  templateUrl: './beacon-q-study-button-page.html',
  styleUrl: './beacon-q-study-button-page.css',
})
export class BeaconQStudyButtonPage {
  private readonly articleService = inject(ArticleService);

  article: Article = this.articleService.articles.find(
    (article) => article.slug === 'beacon-q-study-button',
  ) as Article;

  private readonly imageBase = 'https://res.cloudinary.com/jnv7oicy/image/upload';

  readonly images = {
    v1: `${this.imageBase}/v1790418705/Screenshot_20240314-213225.png`,
    v2: `${this.imageBase}/v1790380252/Screenshot_20240308-081619.png`,
    v3: `${this.imageBase}/v1790418706/Screenshot_2024-05-31_at_22.38.48.png`,
    v4: `${this.imageBase}/v1790418706/Screenshot_2024-05-31_at_22.35.56.png`,
    v5: `${this.imageBase}/v1790418705/Screenshot_20241105-223745.png`,
    results: `${this.imageBase}/v1790418705/Screenshot_2026-09-26_121159.png`,
  };
}
