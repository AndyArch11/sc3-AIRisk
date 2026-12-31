export const communityRiskRatingFields = [
  'communityRisksNewOrExistingService',
  'communityRisksDiscriminationUnintendedBias',
  'communityRisksSinglePointOfFailure',
  'communityRisksHumanOversight',
  'communityRisksOverRelianceFalseAlert',
  'communityRisksLinkageUnclear',
  'communityRisksExplainability',
  'communityRisksBudgetOverrun',
];

export const isLegacyAmbiguousAnswer = (field, value) =>
  (value === 'na' && (
    field.startsWith('fairnessRisks') ||
    (field.startsWith('privacyControlsSensitive') && field !== 'privacyControlsSensitiveData')
  )) || (field === 'elevatedRisk' && value === 'no-very-low');

export const isNotApplicable = (field, value) =>
  !isLegacyAmbiguousAnswer(field, value) && (
    value === 'na' || value === 'not-applicable' ||
    (value === 'new' && communityRiskRatingFields.includes(field))
  );

export const getAnswerStatus = (field, entry) => {
  const value = entry[field];
  if (!value) return 'unanswered';
  if (isLegacyAmbiguousAnswer(field, value)) return 'ambiguous';
  if (isNotApplicable(field, value)) {
    return String(entry[`${field}Details`] || '').trim() ? 'na' : 'na-missing-reason';
  }
  if (
    value === 'unknown' ||
    (value === 'unclear' && !communityRiskRatingFields.includes(field)) ||
    value === 'unclear-veryhigh' ||
    value === 'no-or-unclear' ||
    value === 'no-elevated' ||
    value === 'no-nonelevated' ||
    (field.startsWith('accountabilityResponsible') && value === 'very-high')
  ) return 'unknown';
  return 'rated';
};

export const getAssessmentStatus = (entry, fields) => {
  const counts = { unanswered: 0, ambiguous: 0, unknown: 0, na: 0, 'na-missing-reason': 0, rated: 0 };
  fields.forEach((field) => { counts[getAnswerStatus(field, entry)] += 1; });
  return counts;
};

export const formatAssessmentAnswer = (field, entry) => {
  const value = entry[field];
  if (!value) return '';
  const status = getAnswerStatus(field, entry);
  if (status === 'ambiguous') return 'Previous combined answer - clarification required';
  if (status === 'na-missing-reason') return 'N/A - explanation needed';
  if (status === 'na') return 'N/A';
  if (status === 'unknown') return value === 'unknown' ? 'Unknown - review' : `${value} - uncertainty needs review`;
  if (communityRiskRatingFields.includes(field) && value === 'existing') return 'Low Risk';
  if (communityRiskRatingFields.includes(field) && value === 'unclear') return 'Mid-range Risk';
  return value;
};
