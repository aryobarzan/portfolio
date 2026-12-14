import { Type } from '@angular/core';

export interface Article {
  id: string;
  title: string;
  /** URL segment: the article is served at /articles/<slug>. */
  slug: string;
  /**
   * Lazily loads the article's page component. Its route is generated from this entry, and the
   * component receives the entry through an `article` input (route data + component input binding).
   */
  load: () => Promise<Type<unknown>>;
  /** Short teaser, shown below the title and on the article's card in the list. */
  summary: string;
  /** Optional abstract, shown in the header below the summary, in a dimmer color. Markdown. */
  abstract?: string;
  tags: string[];
  author: string;
  affiliation?: string;
  publishedDate: string;
  /** Optional id of an associated Project (see ProjectService) to cross-link from the header. */
  relatedProjectId?: string;
  coverImage?: string;
  /** Rendered as a "Citations" section at the bottom of the article. */
  citations?: ArticleCitation[];
}

export interface ArticleCitation {
  /** Venue/publication name, shown as the citation's heading. */
  venue: string;
  /** The formatted reference text. */
  text: string;
  /** links to https://doi.org/<doi> unless `url` is set. */
  doi?: string;
  url?: string;
  /** Renders the link as a filled button instead of the default text button. */
  primary?: boolean;
}
