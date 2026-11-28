import { test, expect } from '@playwright/test';

// All records are synthetic. These tests never need a live clinic backend.
const patient = {
  id: 41,
  name: 'Mariam Test',
  phone_number: '0999000041',
  gender: false,
  country: 'Syria',
  city: 'Damascus',
  address: 'Test address',
  date_of_birth: '1974-02-12',
  job: 'Teacher',
  height: 165,
  weight: 68,
};
const secondPatient = { ...patient, id: 42, name: 'Samir Test', phone_number: '0999000042' };

const cases = [
  {
    id: 100,
    patient_id: 41,
    PresentIllness: {
      LesionIllness: { positions1: ['1', '27'], positions2: [1], main_lesion: [], secondary_lesion: [] },
    },
    ReChecks: [],
  },
  {
    id: 200,
    patient_id: 41,
    PresentIllness: {
      LesionIllness: { positions1: [2], positions2: ['2'], main_lesion: [], secondary_lesion: [] },
    },
    ReChecks: [],
  },
];

const faqLists = {
  lesions: [{ id: 1, type: 'Ulcer' }],
  deformities: [],
  classificaations: [],
  causes: [],
  lab_tests: [],
  anticougualent_drugs: [],
};

async function mockBackend(page) {
  await page.route('**/*', async route => {
    const request = route.request();
    if (!['xhr', 'fetch'].includes(request.resourceType())) return route.continue();
    const pathname = new URL(request.url()).pathname.replace(/\/$/, '');
    let body;
    if (pathname.endsWith('/values/faq')) body = { data: faqLists };
    else if (pathname.endsWith('/values/history')) {
      body = { data: { amputations: [], cardiovascular_drugs: [], diabetes_drugs: [] } };
    } else if (/\/patient\/(41|42)$/.test(pathname)) {
      body = { data: { ...(pathname.endsWith('/42') ? secondPatient : patient), MedicalHistory: { htn: false, SinceDM: { number: 5, text: 'II' } }, Cases: cases } };
    } else if (/\/patient(?:\/today|\/cases\/search)?$/.test(pathname)) body = { data: [patient, secondPatient] };
    else if (/\/visits$/.test(pathname)) body = { data: [] };
    else return route.continue();
    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify(body),
    });
  });
}

test.beforeEach(async ({ page }) => {
  await mockBackend(page);
});

async function noHorizontalOverflow(page) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth,
  }));
  expect(dimensions.content, JSON.stringify(dimensions)).toBeLessThanOrEqual(dimensions.viewport + 1);
}

async function saveVisual(page, testInfo, name, target) {
  const path = testInfo.outputPath(`${name}.png`);
  if (target) await target.screenshot({ path, animations: 'disabled' });
  else await page.screenshot({ path, fullPage: true, animations: 'disabled' });
  await testInfo.attach(name, { path, contentType: 'image/png' });
}

const routes = [
  { path: '/clinic', ready: page => page.getByRole('heading', { name: /Login to Your Account/i }) },
  { path: '/patientcreate', ready: page => page.locator('.section-title').filter({ hasText: /^Create Patient$/ }) },
  { path: '/usercreate', ready: page => page.locator('.section-title').filter({ hasText: /^Create New User$/ }) },
  { path: '/patients', ready: page => page.getByRole('button', { name: 'Mariam Test', exact: true }) },
  { path: '/patients/41/faq', ready: page => page.getByRole('button', { name: 'Select foot regions', exact: true }) },
  { path: '/full-search', ready: page => page.getByRole('heading', { name: 'Search Criteria', exact: true }) },
  { path: '/secertaria', ready: page => page.getByText('Appointments reserved for:', { exact: false }) },
  { path: '/secertariatabel', ready: page => page.getByRole('link', { name: 'Mariam Test', exact: true }) },
  { path: '/patients/41/case', ready: page => page.getByRole('heading', { name: 'New Case', exact: true }) },
  { path: '/patients/41/history', ready: page => page.getByRole('heading', { name: 'General History', exact: true }) },
  { path: '/secertariatabel/41/details', ready: page => page.getByRole('heading', { name: 'Patient Details', exact: true }) },
];

for (const route of routes) {
  test(`direct route ${route.path} renders and fits the viewport`, async ({ page }, testInfo) => {
    const runtimeErrors = [];
    page.on('pageerror', error => runtimeErrors.push(error.message));
    const response = await page.goto(route.path);
    expect(response.status()).toBe(200);
    await expect(route.ready(page)).toBeVisible();
    await expect(page.getByText('Something went wrong', { exact: false })).toHaveCount(0);
    await page.waitForLoadState('networkidle');
    await noHorizontalOverflow(page);
    expect(runtimeErrors).toEqual([]);
    await saveVisual(page, testInfo, route.path.slice(1).replaceAll('/', '-'));
  });
}

test('root redirects to login and navigation uses Next.js routes', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/clinic$/);
  await page.goto('/patients');
  await page.getByRole('button', { name: 'Mariam Test', exact: true }).click();
  await page.getByRole('link', { name: 'Show History', exact: true }).click();
  await expect(page).toHaveURL(/\/patients\/41\/history$/);
  await expect(page.getByRole('heading', { name: 'General History', exact: true })).toBeVisible();
});

for (const map of [
  { name: 'foot', trigger: 'Select foot regions', title: 'Foot lesion locations' },
  { name: 'lower-leg', trigger: 'Select lower-leg regions', title: 'Lower-leg lesion locations' },
]) {
  test(`${map.name} SVG supports mouse and keyboard selection and retains state on reopen`, async ({ page }, testInfo) => {
    await page.goto('/patients/41/faq');
    const trigger = page.getByRole('button', { name: map.trigger, exact: true });
    await trigger.click();
    const dialog = page.getByRole('dialog', { name: map.title, exact: true });
    await expect(dialog).toBeVisible();
    const hotspots = dialog.locator('svg [aria-pressed]');
    expect(await hotspots.count()).toBeGreaterThan(10);
    const region = hotspots.first();
    await expect(region).toHaveAttribute('aria-pressed', 'false');
    await region.click();
    await expect(region).toHaveAttribute('aria-pressed', 'true');
    await region.focus();
    await page.keyboard.press('Enter');
    await expect(region).toHaveAttribute('aria-pressed', 'false');
    await page.keyboard.press('Space');
    await expect(region).toHaveAttribute('aria-pressed', 'true');
    await noHorizontalOverflow(page);
    const box = await dialog.boundingBox();
    expect(box.width).toBeLessThanOrEqual(page.viewportSize().width);
    const svg = dialog.locator('svg');
    const ratio = await svg.evaluate(element => {
      const bounds = element.getBoundingClientRect();
      return { displayed: bounds.width / bounds.height, original: element.viewBox.baseVal.width / element.viewBox.baseVal.height };
    });
    expect(Math.abs(ratio.displayed - ratio.original)).toBeLessThan(0.01);
    await page.waitForLoadState('networkidle');
    await saveVisual(page, testInfo, `${map.name}-selected`, dialog);
    await dialog.getByRole('button', { name: 'Close map', exact: true }).click();
    await expect(dialog).not.toBeVisible();
    await trigger.click();
    await expect(hotspots.first()).toHaveAttribute('aria-pressed', 'true');
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
  });
}

test('saved case maps show each case selections and cannot be edited', async ({ page }, testInfo) => {
  await page.goto('/patients/41/history');
  const triggers = page.getByRole('button', { name: 'View foot regions', exact: true });
  await expect(triggers).toHaveCount(2);
  const dialog = page.getByRole('dialog', { name: 'Saved foot lesion locations', exact: true });
  await triggers.first().click();
  await expect(dialog).toBeVisible();
  const pressedRegions = dialog.locator('svg [data-read-only="true"][aria-label$=", selected"]');
  await expect(pressedRegions).toHaveCount(2);
  await expect(dialog.locator('svg [data-region-id="1"]')).toHaveAttribute('aria-label', /, selected$/);
  await expect(dialog.locator('svg [data-region-id="27"]')).toHaveAttribute('aria-label', /, selected$/);
  await expect(dialog.locator('svg [role="button"]')).toHaveCount(0);
  await expect(dialog.getByLabel('Region picker')).toHaveCount(0);
  const before = await dialog.locator('svg').innerHTML();
  // Read-only maps may retain disabled controls or expose regions as image annotations.
  // Programmatic click/keypress verifies that neither path changes the saved selection.
  const region = dialog.locator('svg [data-region-id]').first();
  await region.dispatchEvent('click');
  await region.dispatchEvent('keydown', { key: 'Enter' });
  await region.dispatchEvent('keydown', { key: ' ' });
  expect(await dialog.locator('svg').innerHTML()).toBe(before);
  await saveVisual(page, testInfo, 'saved-foot-regions', dialog);
  await dialog.getByRole('button', { name: 'Close map' }).click();
  await triggers.nth(1).click();
  await expect(pressedRegions).toHaveCount(1);
  await expect(dialog.locator('svg [data-region-id="2"]')).toHaveAttribute('aria-label', /, selected$/);
  await expect(dialog.locator('svg [data-region-id="1"]')).toHaveAttribute('aria-label', /, not selected$/);
  await dialog.getByRole('button', { name: 'Close map' }).click();
});

test('selected regions submit with their saved IDs and backend failures remain visible', async ({ page }) => {
  const runtimeErrors = [];
  page.on('pageerror', error => runtimeErrors.push(error.message));
  const submissions = [];
  let failSave = false;
  await page.route('**/patient/42/case', async route => {
    submissions.push(route.request());
    await route.fulfill({
      status: failSave ? 503 : 200,
      contentType: 'application/json',
      headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify(failSave ? { message: 'Synthetic save unavailable' } : { data: { id: 201 } }),
    });
  });
  await page.goto('/patients/42/faq');
  for (const triggerName of ['Select foot regions', 'Select lower-leg regions']) {
    await page.getByRole('button', { name: triggerName, exact: true }).click();
    const dialog = page.getByRole('dialog');
    await dialog.locator('svg [data-region-id="1"]').click();
    await dialog.getByRole('button', { name: 'Close map', exact: true }).click();
  }
  await page.getByRole('button', { name: 'Save patient Info', exact: true }).click();
  await expect(page.getByText('FAQ case created!', { exact: true })).toBeVisible();
  expect(submissions).toHaveLength(1);
  expect(submissions[0].method()).toBe('POST');
  expect(submissions[0].headers()['content-type']).toContain('multipart/form-data');
  const field = submissions[0].postData().match(/name="present_illness"\r\n\r\n([\s\S]*?)\r\n--/);
  expect(field, 'The submitted form contains present_illness JSON').toBeTruthy();
  const presentIllness = JSON.parse(field[1]);
  expect(presentIllness.lesion.positions1).toEqual(['1']);
  expect(presentIllness.lesion.positions2).toEqual(['1']);
  failSave = true;
  await page.getByRole('button', { name: 'Save patient Info', exact: true }).click();
  await expect(page.getByText(/Synthetic save unavailable/)).toBeVisible();
  expect(submissions).toHaveLength(2);
  expect(runtimeErrors).toEqual([]);
});

test('direct follow-up route submits to the URL patient ID', async ({ page }) => {
  const runtimeErrors = [];
  page.on('pageerror', error => runtimeErrors.push(error.message));
  await page.route('**/patient/*/recheck', route => route.fulfill({
    status: 200,
    contentType: 'application/json',
    headers: { 'access-control-allow-origin': '*' },
    body: JSON.stringify({ data: { id: 301 } }),
  }));
  await page.goto('/patients/42/case');
  await page.locator('select').first().selectOption('dry');
  const [request] = await Promise.all([
    page.waitForRequest(request => request.method() === 'POST' && request.url().endsWith('/recheck')),
    page.getByRole('button', { name: 'Add Case', exact: true }).click(),
  ]);
  expect(new URL(request.url()).pathname).toMatch(/\/patient\/42\/recheck$/);
  expect(request.postData()).toContain('dry');
  expect(runtimeErrors).toEqual([]);
});

test('switching patients through client navigation clears the previous patient draft', async ({ page }) => {
  await page.goto('/patients');
  await page.getByRole('button', { name: 'Mariam Test', exact: true }).click();
  await page.getByRole('link', { name: 'New Case', exact: true }).click();
  await expect(page).toHaveURL(/\/patients\/41\/faq$/);
  await page.getByRole('button', { name: 'Select foot regions', exact: true }).click();
  let dialog = page.getByRole('dialog', { name: 'Foot lesion locations', exact: true });
  await dialog.locator('svg [data-region-id="1"]').click();
  await expect(dialog.locator('svg [data-region-id="1"]')).toHaveAttribute('aria-pressed', 'true');
  await dialog.getByRole('button', { name: 'Close map', exact: true }).click();
  await page.getByRole('button', { name: 'Go back', exact: true }).click();
  await expect(page).toHaveURL(/\/patients$/);
  await page.getByRole('button', { name: 'Samir Test', exact: true }).click();
  await page.getByRole('link', { name: 'New Case', exact: true }).click();
  await expect(page).toHaveURL(/\/patients\/42\/faq$/);
  await page.getByRole('button', { name: 'Select foot regions', exact: true }).click();
  dialog = page.getByRole('dialog', { name: 'Foot lesion locations', exact: true });
  await expect(dialog.locator('svg [data-region-id="1"]')).toHaveAttribute('aria-pressed', 'false');
  await expect(dialog.getByRole('status')).toHaveText('No regions selected.');
});
