import fetch from 'node-fetch';
import { NEWS_API_KEY, NEWS_API_URL } from '../config/config.js';
import { isPositive } from './sentimentService.js';

export async function fetchPositiveNews() {
  const response = await fetch(`${NEWS_API_URL}&apiKey=${NEWS_API_KEY}`);
  const data = await response.json();

  if (!data.articles) return [];

  const positiveArticles = data.articles.filter(article => {
    const content = article.title + ' ' + (article.description || '');
    return isPositive(content);
  });
}