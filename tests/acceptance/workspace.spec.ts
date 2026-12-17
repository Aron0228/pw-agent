import {expect, test} from '@playwright/test';

test('a visitor opens the workspace and sees a connected application', async ({page}) => {
  await page.goto('/');
  await expect(page.getByRole('heading', {name: 'Hiteligénylési asszisztens'})).toBeVisible();
  await expect(page.getByRole('region', {name: 'Böngésző'})).toBeVisible();
  const chat = page.getByRole('region', {name: 'Beszélgetés'});
  await expect(chat.getByRole('status')).toHaveText('Az API elérhető.');
});
