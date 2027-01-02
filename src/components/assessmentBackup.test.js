import { describe, expect, test } from 'vitest';
import { createAssessmentBackup, parseAssessmentBackup } from './assessmentBackup';

const draft = { form: { projectName: 'Draft', fairnessRisksIncompleteData: 'unknown' }, editIndex: null, viewMode: 'extended', isOpen: true };

describe('JSON assessment backups', () => {
  test('round-trips saved entries and an unfinished draft', () => {
    const entries = [{ rowId: 7, projectName: 'Saved', privacyByDesign: 'no-or-unclear' }];
    expect(parseAssessmentBackup(createAssessmentBackup(entries, draft))).toEqual({ entries, draft });
  });

  test.each([
    'not JSON',
    '{}',
    JSON.stringify({ format: 'sc3-ai-risk-assessment', version: 2, entries: [], draft }),
    createAssessmentBackup([{ projectName: { nested: true } }], draft),
    createAssessmentBackup([], { ...draft, editIndex: 0 }),
    createAssessmentBackup([], { ...draft, viewMode: 'other' }),
  ])('rejects invalid or unsupported backup data', (text) => {
    expect(() => parseAssessmentBackup(text)).toThrow();
  });
});
