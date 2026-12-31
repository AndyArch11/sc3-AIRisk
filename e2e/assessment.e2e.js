import { expect, test } from '@playwright/test';
import { Workbook } from 'exceljs-community';
import { readFile } from 'node:fs/promises';

const nameField = (page) => page.locator('[name="projectName"]');
const descriptionField = (page) => page.locator('[name="projectDescription"]');
const assessmentRows = (page) => page.locator('.air-risk-table tbody tr');

async function submitAssessment(page, name, description, buyAI) {
  await nameField(page).fill(name);
  await descriptionField(page).fill(description);
  if (buyAI) {
    await page.getByLabel('Extended (All fields)').check();
    await page.locator('[name="buyAI"]').selectOption(buyAI);
  }
  await page.getByRole('button', { name: 'Submit AI Risk Details' }).click();
}

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('serves project and security contact files', async ({ request }) => {
  const llms = await request.get('/llms.txt');
  expect(llms.ok()).toBe(true);
  expect(llms.headers()['content-type']).toContain('text/plain');
  expect(await llms.text()).toContain('mailto:hello@sc3.com.au');

  const security = await request.get('/.well-known/security.txt');
  expect(security.ok()).toBe(true);
  expect(security.headers()['content-type']).toContain('text/plain');
  const contents = await security.text();
  expect(contents).toContain('Contact: mailto:hello@sc3.com.au');
  const expires = contents.match(/^Expires: (.+)$/m);
  expect(expires).not.toBeNull();
  expect(Date.parse(expires[1])).toBeGreaterThan(Date.now());
});

test('validates required fields and preserves edited assessment answers', async ({ page }) => {
  await page.getByRole('button', { name: 'Submit AI Risk Details' }).click();
  expect(await nameField(page).evaluate((element) => element.validity.valueMissing)).toBe(true);
  await expect(assessmentRows(page)).toHaveCount(0);

  await nameField(page).fill('Assessment Alpha');
  await page.getByRole('button', { name: 'Submit AI Risk Details' }).click();
  expect(await descriptionField(page).evaluate((element) => element.validity.valueMissing)).toBe(true);

  await submitAssessment(page, 'Assessment Alpha', 'Original description', 'yes');
  await expect(assessmentRows(page)).toHaveCount(1);
  await assessmentRows(page).first().getByText('Assessment Alpha', { exact: true }).click();
  await page.getByLabel('Extended (All fields)').check();
  await expect(page.locator('[name="buyAI"]')).toHaveValue('yes');
  await page.locator('[name="buyAI"]').selectOption('no');
  await descriptionField(page).fill('Updated description');
  await expect(page.locator('[name="buyAI"]')).toHaveValue('no');
  await page.getByRole('button', { name: 'Update Entry' }).click();

  await expect(assessmentRows(page)).toHaveCount(1);
  await expect(assessmentRows(page).first()).toContainText('Updated description');
  await assessmentRows(page).first().getByText('Assessment Alpha', { exact: true }).click();
  await page.getByLabel('Extended (All fields)').check();
  await expect(page.locator('[name="buyAI"]')).toHaveValue('no');
});

test('keeps the risk table scrollable, visible and wider than the form on desktop', async ({ page }) => {
  for (const width of [1920, 1440, 1024, 900, 769, 768, 390]) {
    await page.setViewportSize({ width, height: 900 });
    if (width === 1920) await submitAssessment(page, 'Layout test', 'Table scroll test');

    const scroll = page.locator('.air-table-scroll');
    await scroll.evaluate(element => { element.scrollLeft = 0; });
    const geometry = await scroll.evaluate(element => {
      const wrapper = element.getBoundingClientRect();
      const table = element.querySelector('.air-risk-table').getBoundingClientRect();
      const firstCell = element.querySelector('thead th').getBoundingClientRect();
      return {
        left: wrapper.left,
        right: wrapper.right,
        tableLeft: table.left,
        firstCellLeft: firstCell.left,
        clientWidth: element.clientWidth,
        scrollWidth: element.scrollWidth,
        viewportWidth: document.documentElement.clientWidth,
        formWidth: document.querySelector('.air-main-container').getBoundingClientRect().width,
      };
    });
    expect(geometry.left).toBeGreaterThanOrEqual(0);
    expect(geometry.right).toBeLessThanOrEqual(geometry.viewportWidth);
    expect(geometry.tableLeft).toBeGreaterThanOrEqual(geometry.left - 1);
    expect(geometry.firstCellLeft).toBeGreaterThanOrEqual(geometry.left - 1);
    expect(geometry.scrollWidth).toBeGreaterThan(geometry.clientWidth);
    if (width >= 1024) {
      expect(geometry.clientWidth).toBeGreaterThan(geometry.formWidth);
      expect(geometry.clientWidth).toBeGreaterThanOrEqual(geometry.viewportWidth - 40);
    }

    await scroll.evaluate(element => { element.scrollLeft = element.scrollWidth; });
    expect(await scroll.evaluate(element => element.scrollLeft)).toBeGreaterThan(0);
  }
});

test('reorders and removes assessments and confirms starting over', async ({ page }) => {
  await submitAssessment(page, 'Assessment Alpha', 'First assessment');
  await page.getByRole('button', { name: 'Add New Process' }).click();
  await submitAssessment(page, 'Assessment Beta', 'Second assessment');
  await expect(assessmentRows(page)).toHaveCount(2);

  await assessmentRows(page).nth(1).getByTitle('Move Up').click();
  await expect(assessmentRows(page).nth(0).locator('td').first()).toHaveText('Assessment Beta');
  await expect(assessmentRows(page).nth(1).locator('td').first()).toHaveText('Assessment Alpha');
  await assessmentRows(page).nth(0).getByTitle('Remove Entry').click();
  await expect(assessmentRows(page)).toHaveCount(1);
  await expect(assessmentRows(page).first().locator('td').first()).toHaveText('Assessment Alpha');

  const startNew = page.getByRole('button', { name: 'Start New' });
  let dialogPromise = page.waitForEvent('dialog');
  let clickPromise = startNew.click();
  let dialog = await dialogPromise;
  expect(dialog.type()).toBe('confirm');
  await dialog.dismiss();
  await clickPromise;
  await expect(assessmentRows(page)).toHaveCount(1);

  dialogPromise = page.waitForEvent('dialog');
  clickPromise = startNew.click();
  dialog = await dialogPromise;
  await dialog.accept();
  await clickPromise;
  await expect(assessmentRows(page)).toHaveCount(0);
  await expect(nameField(page)).toHaveValue('');
  await expect(descriptionField(page)).toHaveValue('');
});

test('downloads an Excel workbook containing the assessment', async ({ page }) => {
  await submitAssessment(page, 'Export project', 'Export description', 'yes');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export to Excel' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/^SC3_AI_Risk_Assessment_Export_.*\.xlsx$/);

  const workbook = new Workbook();
  await workbook.xlsx.readFile(await download.path());
  expect(workbook.worksheets.map((sheet) => sheet.name)).toEqual([
    'AI Risk Assessment Guidance',
    'AI Risk Assessment Entries',
  ]);
  expect(workbook.getWorksheet('AI Risk Assessment Guidance').getCell('A1').value).toBe('Topic');
  const entries = workbook.getWorksheet('AI Risk Assessment Entries');
  expect(entries.getCell('A2').value).toBe('Project / System Name');
  expect(entries.getCell('A3').value).toBe('Export project');
  expect(entries.getCell('B3').value).toBe('Export description');
  expect(entries.getCell('T3').value).toBe('yes');
});

test('backs up and restores an unsaved draft without submitted assessments', async ({ page }) => {
  await nameField(page).fill('Unfinished assessment');
  await descriptionField(page).fill('Draft description');
  await page.getByLabel('Extended (All fields)').check();
  await page.locator('[name="fairnessRisksIncompleteData"]').selectOption('not-applicable');
  await page.locator('[name="fairnessRisksIncompleteDataDetails"]').fill('Not applicable here');
  page.once('dialog', dialog => dialog.accept());
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export JSON' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/^SC3_AI_Risk_Assessment_.*\.json$/);
  const file = { name: 'backup.json', mimeType: 'application/json', buffer: await readFile(await download.path()) };

  await page.reload();
  expect(await nameField(page).inputValue()).toBe('');
  page.once('dialog', dialog => dialog.accept());
  await page.getByLabel('Import JSON backup file').setInputFiles(file);
  await expect(page.getByRole('status')).toContainText('Imported 0 assessment(s) and the draft');
  await expect(page.getByLabel('Extended (All fields)')).toBeChecked();
  await expect(nameField(page)).toHaveValue('Unfinished assessment');
  await expect(descriptionField(page)).toHaveValue('Draft description');
  await expect(page.locator('[name="fairnessRisksIncompleteData"]')).toHaveValue('not-applicable');
  await expect(page.locator('[name="fairnessRisksIncompleteDataDetails"]')).toHaveValue('Not applicable here');
  await page.getByRole('button', { name: 'Submit AI Risk Details' }).click();
  await expect(assessmentRows(page)).toHaveCount(1);
});

test('restores saved assessments and edits, while rejecting invalid and cancelled imports', async ({ page }) => {
  await submitAssessment(page, 'Saved assessment', 'Original description', 'yes');
  await assessmentRows(page).first().getByText('Saved assessment', { exact: true }).click();
  await page.getByLabel('Extended (All fields)').check();
  await nameField(page).fill('Unsaved edit');
  await page.locator('[name="buyAI"]').selectOption('no');
  page.once('dialog', dialog => dialog.accept());
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export JSON' }).click();
  const download = await downloadPromise;
  const file = { name: 'backup.json', mimeType: 'application/json', buffer: await readFile(await download.path()) };

  await page.reload();
  await submitAssessment(page, 'Current assessment', 'Keep until confirmed');
  await page.getByRole('button', { name: 'Add New Process' }).click();
  await nameField(page).fill('Current draft');
  const input = page.getByLabel('Import JSON backup file');
  await input.setInputFiles({ name: 'invalid.json', mimeType: 'application/json', buffer: Buffer.from('{') });
  await expect(page.getByRole('alert')).toContainText('not valid JSON');
  await expect(assessmentRows(page).first()).toContainText('Current assessment');
  await expect(nameField(page)).toHaveValue('Current draft');

  page.once('dialog', dialog => dialog.dismiss());
  await input.setInputFiles(file);
  await expect(assessmentRows(page).first()).toContainText('Current assessment');
  await expect(nameField(page)).toHaveValue('Current draft');

  page.once('dialog', dialog => dialog.accept());
  await input.setInputFiles(file);
  await expect(assessmentRows(page).first()).toContainText('Saved assessment');
  await expect(page.getByLabel('Extended (All fields)')).toBeChecked();
  await expect(nameField(page)).toHaveValue('Unsaved edit');
  await expect(page.locator('[name="buyAI"]')).toHaveValue('no');
  await page.getByRole('button', { name: 'Update Entry' }).click();
  await expect(assessmentRows(page)).toHaveCount(1);
  await expect(assessmentRows(page).first()).toContainText('Unsaved edit');
  await page.getByRole('button', { name: 'Add New Process' }).click();
  await submitAssessment(page, 'Another assessment', 'New entry');
  await assessmentRows(page).nth(1).getByTitle('Move Up').click();
  await expect(assessmentRows(page).nth(0)).toContainText('Another assessment');
  await expect(assessmentRows(page).nth(1)).toContainText('Unsaved edit');
});

test('warns before exporting unencrypted JSON and allows cancellation', async ({ page }) => {
  await nameField(page).fill('Draft remains');
  let downloadCount = 0;
  page.on('download', () => { downloadCount++; });
  let promptText;
  page.once('dialog', async dialog => {
    promptText = dialog.message();
    await dialog.dismiss();
  });
  await page.getByRole('button', { name: 'Export JSON' }).click();
  expect(promptText).toMatch(/sensitive information/i);
  expect(promptText).toMatch(/unencrypted plain text/i);
  expect(downloadCount).toBe(0);
  await expect(nameField(page)).toHaveValue('Draft remains');
  await expect(page.getByText('JSON backup downloaded. Store it securely.')).toHaveCount(0);

  page.once('dialog', dialog => dialog.accept());
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export JSON' }).click();
  expect((await downloadPromise).suggestedFilename()).toMatch(/\.json$/);
});

test('captures, edits and exports extended assessment details', async ({ page }) => {
  await expect(page.getByLabel('Business Unit:')).toHaveCount(0);
  await expect(page.getByLabel('Assessor:')).toHaveCount(0);
  await expect(page.getByLabel('Assessed Date:')).toHaveCount(0);
  await expect(page.getByLabel('Risk Owner:')).toHaveCount(0);

  await nameField(page).fill('Extended project');
  await descriptionField(page).fill('Extended details');
  await page.getByLabel('Extended (All fields)').check();
  const defaultDate = await page.getByLabel('Assessed Date:').inputValue();
  expect(defaultDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  await page.getByLabel('Business Unit:').fill('Digital Services');
  await page.getByLabel('Assessor:').fill('Alex');
  await page.getByLabel('Assessed Date:').fill('2026-11-15');
  await page.getByLabel('Risk Owner:').fill('Morgan');
  await page.locator('[name="businessGoals"]').fill('Improve service');
  await page.getByLabel('Basic (Essential fields only)').check();
  await page.getByLabel('Extended (All fields)').check();
  await expect(page.getByLabel('Business Unit:')).toHaveValue('Digital Services');
  await expect(page.getByLabel('Assessor:')).toHaveValue('Alex');
  await expect(page.getByLabel('Assessed Date:')).toHaveValue('2026-11-15');
  await expect(page.getByLabel('Risk Owner:')).toHaveValue('Morgan');
  await page.getByRole('button', { name: 'Submit AI Risk Details' }).click();

  const row = assessmentRows(page).first();
  const headers = await page.locator('.air-risk-table thead tr').nth(1).locator('th').allTextContents();
  await expect(page.locator('.air-th-group-risk-details')).toHaveAttribute('colspan', '19');
  await expect(row.locator('td').nth(headers.indexOf('Business Unit'))).toHaveText('Digital Services');
  await expect(row.locator('td').nth(headers.indexOf('Assessor'))).toHaveText('Alex');
  await expect(row.locator('td').nth(headers.indexOf('Assessed Date'))).toHaveText('2026-11-15');
  await expect(row.locator('td').nth(headers.indexOf('Risk Owner'))).toHaveText('Morgan');
  await expect(row).toContainText('Improve service');
  await row.getByText('Extended project', { exact: true }).click();
  await page.getByLabel('Extended (All fields)').check();
  await expect(page.getByLabel('Assessor:')).toHaveValue('Alex');
  await expect(page.getByLabel('Assessed Date:')).toHaveValue('2026-11-15');
  await expect(page.locator('[name="businessGoals"]')).toHaveValue('Improve service');
  await page.getByLabel('Assessor:').fill('Taylor');
  await page.getByLabel('Assessed Date:').fill('2026-12-10');
  await page.getByRole('button', { name: 'Update Entry' }).click();

  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export to Excel' }).click();
  const download = await downloadPromise;
  const workbook = new Workbook();
  await workbook.xlsx.readFile(await download.path());
  const sheet = workbook.getWorksheet('AI Risk Assessment Entries');
  const columns = new Map();
  sheet.getRow(2).eachCell((cell, index) => columns.set(cell.value, index));
  expect(sheet.getCell(3, columns.get('Business Unit')).value).toBe('Digital Services');
  expect(sheet.getCell(3, columns.get('Assessor')).value).toBe('Taylor');
  expect(sheet.getCell(3, columns.get('Assessed Date')).value).toBe('2026-12-10');
  expect(sheet.getCell(3, columns.get('Risk Owner')).value).toBe('Morgan');
  expect(sheet.getCell('T1').value).toBe('AI Assessment Required?');

  await page.getByRole('button', { name: 'Add New Process' }).click();
  await page.getByLabel('Extended (All fields)').check();
  await expect(page.getByLabel('Business Unit:')).toHaveValue('');
  await expect(page.getByLabel('Assessor:')).toHaveValue('');
  await expect(page.getByLabel('Assessed Date:')).toHaveValue(defaultDate);
  await expect(page.getByLabel('Risk Owner:')).toHaveValue('');
});

test('keeps N/A, uncertainty and very-low ratings distinct when saving and editing', async ({ page }) => {
  const overall = page.getByRole('group', { name: 'Overall Risk Summary' });
  const fairness = overall.locator('tr').filter({ has: page.getByText('Fairness', { exact: true }) });
  const privacy = overall.locator('tr').filter({ has: page.getByText('Privacy and Security', { exact: true }) });
  const status = page.getByRole('region', { name: 'Assessment answer status' });
  await expect(fairness).toContainText('No rated answers');
  await expect(fairness.locator('td span')).toHaveCount(0);

  await nameField(page).fill('Answer status');
  await descriptionField(page).fill('Separate risk states');
  await page.getByLabel('Extended (All fields)').check();
  await page.locator('[name="fairnessRisksIncompleteData"]').selectOption('not-applicable');
  await expect(status).toContainText('1 N/A needing explanation');
  await expect(fairness).toContainText('No rated answers');
  await expect(fairness.locator('td span')).toHaveCount(0);
  await page.getByRole('button', { name: 'Submit AI Risk Details' }).click();

  await assessmentRows(page).first().getByText('Answer status', { exact: true }).click();
  await page.getByLabel('Extended (All fields)').check();
  await expect(page.locator('[name="fairnessRisksIncompleteData"]')).toHaveValue('not-applicable');
  await page.locator('[name="fairnessRisksIncompleteDataDetails"]').fill('No applicable dataset');
  await expect(status).toContainText('1 N/A with explanation');
  await page.locator('[name="fairnessRisksPoorlyDefined"]').selectOption('very-low');
  await page.locator('[name="privacyByDesign"]').selectOption('no-or-unclear');
  await expect(fairness.locator('td').nth(1)).toContainText('🔵');
  await expect(privacy).toContainText('Rated answers');
  await expect(privacy).toContainText('1 need review');
  await expect(privacy.locator('td').nth(5)).toContainText('🔵');
  await page.getByRole('button', { name: 'Update Entry' }).click();

  await assessmentRows(page).first().getByText('Answer status', { exact: true }).click();
  await page.getByLabel('Extended (All fields)').check();
  await expect(page.locator('[name="fairnessRisksPoorlyDefined"]')).toHaveValue('very-low');
  await expect(page.locator('[name="privacyByDesign"]')).toHaveValue('no-or-unclear');
  await expect(page.locator('[name="fairnessRisksIncompleteDataDetails"]')).toHaveValue('No applicable dataset');
});

test.describe('mobile layout', () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test('creates an assessment and displays its report', async ({ page }) => {
    await submitAssessment(page, 'Mobile assessment', 'Created on a small screen');
    await expect(assessmentRows(page)).toHaveCount(1);
    await page.locator('.air-report-summary').click();
    const report = page.locator('.air-report-content');
    await expect(report.getByText('Total Assessments', { exact: true })).toBeVisible();
    await expect(report.locator('.air-report-stat').first()).toContainText('1');
  });
});
