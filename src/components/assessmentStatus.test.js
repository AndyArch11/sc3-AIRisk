import { describe, expect, test } from 'vitest';
import { RiskLevelUtils } from './AIRiskForm';
import { formatAssessmentAnswer, getAnswerStatus } from './assessmentStatus';

describe('assessment answer status and scoring', () => {
  test.each([
    ['fairnessRisksIncompleteData', '', '', 'unanswered', 0],
    ['fairnessRisksIncompleteData', 'unknown', '', 'unknown', 0],
    ['fairnessRisksIncompleteData', 'not-applicable', '  ', 'na-missing-reason', 1],
    ['fairnessRisksIncompleteData', 'not-applicable', 'Not used', 'na', 1],
    ['fairnessRisksIncompleteData', 'very-low', '', 'rated', 2],
    ['fairnessRisksIncompleteData', 'na', 'Old note', 'ambiguous', 0],
    ['privacyControlsSensitiveChildren', 'na', '', 'ambiguous', 0],
    ['elevatedRisk', 'no-very-low', '', 'ambiguous', 0],
    ['elevatedRisk', 'no-very-low-confirmed', '', 'rated', 2],
    ['communityRisksNewOrExistingService', 'new', 'Not applicable', 'na', 1],
    ['communityRisksNewOrExistingService', 'existing', '', 'rated', 3],
    ['communityRisksNewOrExistingService', 'unclear', '', 'rated', 4],
    ['privacyByDesign', 'no-or-unclear', '', 'unknown', 6],
    ['privacyControlsSensitiveData', 'unclear', '', 'unknown', 6],
    ['communityHarmsReversibleConfidenceLevel', 'unclear', '', 'unknown', 5],
  ])('%s=%s is %s', (field, value, reason, status, risk) => {
    const entry = { [field]: value, [`${field}Details`]: reason };
    expect(getAnswerStatus(field, entry)).toBe(status);
    expect(RiskLevelUtils.getRiskLevel(field, value)).toBe(risk);
  });

  test('formats exports without conflating legacy, N/A, unknown and community ratings', () => {
    expect(formatAssessmentAnswer('fairnessRisksIncompleteData', { fairnessRisksIncompleteData: 'na' }))
      .toBe('Previous combined answer - clarification required');
    expect(formatAssessmentAnswer('fairnessRisksIncompleteData', { fairnessRisksIncompleteData: 'not-applicable' }))
      .toBe('N/A - explanation needed');
    expect(formatAssessmentAnswer('fairnessRisksIncompleteData', {
      fairnessRisksIncompleteData: 'not-applicable', fairnessRisksIncompleteDataDetails: 'No data',
    })).toBe('N/A');
    expect(formatAssessmentAnswer('fairnessRisksIncompleteData', { fairnessRisksIncompleteData: 'unknown' }))
      .toBe('Unknown - review');
    expect(formatAssessmentAnswer('communityRisksNewOrExistingService', { communityRisksNewOrExistingService: 'unclear' }))
      .toBe('Mid-range Risk');
    expect(formatAssessmentAnswer('communityRisksNewOrExistingService', { communityRisksNewOrExistingService: 'existing' }))
      .toBe('Low Risk');
  });
});
