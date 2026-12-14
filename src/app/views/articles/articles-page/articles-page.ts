import { Component } from '@angular/core';
import { Article } from '../../../core/services/article/article';
import { ARTICLES } from '../../../core/services/article/articles';
import { ArticleCard } from '../common/article-card/article-card';

@Component({
  selector: 'app-articles',
  imports: [ArticleCard],
  templateUrl: './articles-page.html',
  styleUrl: './articles-page.css',
})
export class ArticlesPage {
  readonly articles: readonly Article[] = ARTICLES;

  getAnimationStyle(index: number): { [key: string]: string } {
    // Have the article cards animate sequentially based on their indices.
    return {
      'animation-delay': `${(index + 1) * 100}ms`,
    };
  }
}
