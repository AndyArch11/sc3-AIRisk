const format = 'sc3-ai-risk-assessment';
const version = 1;
const viewModes = ['minimal', 'basic', 'extended', 'summary'];

const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isForm = value => isRecord(value) && Object.entries(value).every(([key, field]) =>
  !['__proto__', 'constructor', 'prototype'].includes(key) &&
  (key === 'rowId' ? Number.isSafeInteger(field) && field >= 0 : typeof field === 'string')
);

export const createAssessmentBackup = (entries, draft) =>
  JSON.stringify({ format, version, entries, draft }, null, 2);

export const parseAssessmentBackup = (text) => {
  let backup;
  try {
    backup = JSON.parse(text);
  } catch {
    throw new Error('The selected file is not valid JSON.');
  }
  if (!isRecord(backup) || backup.format !== format || backup.version !== version) {
    throw new Error('The selected file is not a supported AI Risk JSON backup.');
  }
  const { entries, draft } = backup;
  if (!Array.isArray(entries) || !entries.every(isForm) || !isRecord(draft) ||
      !isForm(draft.form) || typeof draft.isOpen !== 'boolean' || !viewModes.includes(draft.viewMode) ||
      !(draft.editIndex === null || (Number.isInteger(draft.editIndex) &&
        draft.editIndex >= 0 && draft.editIndex < entries.length))) {
    throw new Error('The JSON backup contains invalid assessment or draft data.');
  }
  return { entries, draft };
};
