import { expect, test } from '@playwright/test';

test('a patient searches, books, sees and cancels an appointment', async ({ page }) => {
  const password = process.env.E2E_DEMO_PASSWORD;
  if (!password) throw new Error('E2E_DEMO_PASSWORD is required');

  await page.goto('/login');
  await page.getByLabel('Adresse e-mail').fill('demo.patient1@example.com');
  await page.getByLabel('Mot de passe', { exact: true }).fill(password);
  await page.getByRole('button', { name: 'Se connecter', exact: true }).click();
  await expect(page).toHaveURL(/\/patient$/);

  await page.goto('/');
  await page.getByRole('search').getByRole('button', { name: 'Rechercher' }).click();
  await page
    .getByRole('link', { name: 'Voir le profil et les créneaux' })
    .first()
    .click();

  const slots = page.locator('fieldset button[aria-pressed]');
  await expect(slots.first()).toBeVisible();
  // A late slot is always far enough ahead to be cancelled.
  await slots.last().click();
  await page.getByRole('button', { name: 'Confirmer le rendez-vous' }).click();

  await expect(page).toHaveURL(/\/patient\/appointments\/[^?]+\?confirmed=1/);
  await expect(page.getByText(/Votre rendez-vous est confirmé/)).toBeVisible();
  const path = new URL(page.url()).pathname;

  await page.getByRole('link', { name: 'Retour à mon espace' }).click();
  await page.locator(`a[href="${path}"]`).click();

  await page.getByRole('button', { name: 'Annuler le rendez-vous' }).click();
  await page.getByRole('button', { name: 'Oui, annuler' }).click();
  await expect(page.getByText(/Statut : Annul/)).toBeVisible();
});
