import { test, expect } from './fixtureapi.js';
import { ArticleResponse } from './types.js';

test('Create, update and delete an article using fixture', async ({ api }) => {
  // 1. Create a new article with unique data
  const articlePayload = {
    title: `Test Article ${Date.now()}`,
    description: 'Automated test description',
    body: 'Automated test body content',
    tagList: ['automation', 'playwright'],
  };

  const created = await api.post<ArticleResponse>(
    '/articles',
    { article: articlePayload },
    201
  );

  // 2. Update the created article
  const updatedPayload = {
    title: `Updated Article ${Date.now()}`,
    description: 'Updated automated test description',
    body: 'Updated automated test body content',
  };

  const updated = await api.put<ArticleResponse>(
    `/articles/${created.article.slug}`,
    { article: updatedPayload },
    200
  );

  expect(created.article.title).toBe(articlePayload.title);
  expect(created.article.tagList).toEqual(articlePayload.tagList);
  expect(updated.article.title).toBe(updatedPayload.title);

  // 3. Delete the created article and verify deletion
  await api.delete(`/articles/${updated.article.slug}`, 204);
  await api.delete(`/articles/${updated.article.slug}`, 404);
});
