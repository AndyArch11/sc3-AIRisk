import { render, screen, within } from '@testing-library/react';
import { RiskLevelUtils } from './AIRiskForm';
import AIRiskReport from './AIRiskReport';

const stat = (label) => screen.getByText(label, { exact: true }).parentElement;

test('reports uncertainty and N/A separately from risk ratings and completion', () => {
  const entry = {
    projectName: 'Status test',
    communityRisksNewOrExistingService: 'new',
    communityRisksNewOrExistingServiceDetails: 'New service',
    fairnessRisksIncompleteData: 'na',
    fairnessRisksPoorlyDefined: 'not-applicable',
    fairnessRisksNoMonitoring: 'very-low',
    privacyByDesign: 'no-or-unclear',
  };
  const { container } = render(<AIRiskReport entries={[entry]} />);

  expect(stat('Risk Fields Completed')).toHaveTextContent(/^2\//);
  expect(stat('Uncertain or Ambiguous Answers')).toHaveTextContent('2');
  expect(stat('N/A Needing Explanation')).toHaveTextContent('1');
  expect(stat('N/A With Explanation')).toHaveTextContent('1');
  expect(stat('Highest Risk Level')).toHaveTextContent('Very High');
  const riskChart = screen.getByText('Risk Level Distribution').parentElement;
  expect(within(riskChart).getByText('Very High (1)')).toBeInTheDocument();
  expect(within(riskChart).getByText('Very Low (1)')).toBeInTheDocument();
  expect(within(riskChart).queryByText(/N\/A/)).not.toBeInTheDocument();
  const aggregateRisk = stat('Risk Assessment Completion').querySelector('.air-report-stat-value').textContent;
  expect(container.querySelector('.air-report-entry-completion')).toHaveTextContent(`Risk: ${aggregateRisk}`);
  expect(screen.queryByText(/Good Risk Assessment Coverage/)).not.toBeInTheDocument();
});

test('does not present N/A or uncertain procurement answers as compliant', () => {
  const fields = RiskLevelUtils.getSectionFields().Procurement;
  const allNa = Object.fromEntries(fields.flatMap(field => [[field, 'na'], [`${field}Details`, 'Not applicable']]));
  const { rerender } = render(<AIRiskReport entries={[allNa]} />);
  expect(stat('Highest Risk Level')).toHaveTextContent('Not rated');
  expect(screen.getByText('No risk data available')).toBeInTheDocument();
  expect(screen.queryByText(/Procurement Compliant/)).not.toBeInTheDocument();

  const uncertain = Object.fromEntries(fields.map(field => [field, 'yes']));
  uncertain[fields[0]] = 'unknown';
  rerender(<AIRiskReport entries={[uncertain]} />);
  expect(screen.queryByText(/Procurement Compliant/)).not.toBeInTheDocument();
});

test('does not claim good risk coverage when every completed answer is N/A', () => {
  const sections = RiskLevelUtils.getSectionFields();
  const fields = Object.entries(sections)
    .filter(([section]) => !['AI Assessment', 'Human Rights', 'Community Benefits'].includes(section))
    .flatMap(([, values]) => values);
  const entry = Object.fromEntries(fields.flatMap(field => [
    [field, 'not-applicable'], [`${field}Details`, 'Not applicable'],
  ]));
  render(<AIRiskReport entries={[entry]} />);

  expect(stat('Risk Assessment Completion')).toHaveTextContent('100%');
  expect(stat('Highest Risk Level')).toHaveTextContent('Not rated');
  expect(screen.getByText('No risk data available')).toBeInTheDocument();
  expect(screen.queryByText(/Good Risk Assessment Coverage/)).not.toBeInTheDocument();
});

test('only reports measurable benefits for actual benefit ratings', () => {
  const { rerender } = render(<AIRiskReport entries={[{
    communityBenefitsQuality: 'na',
    communityBenefitsQualityDetails: 'Not applicable',
    communityBenefitsProcessing: 'unknown',
  }]} />);
  expect(screen.queryByText(/measurable community benefits/)).not.toBeInTheDocument();

  rerender(<AIRiskReport entries={[{ communityBenefitsQuality: 'very_low' }]} />);
  expect(screen.getByText('Very Low', { exact: false, selector: 'span' })).toBeInTheDocument();
  expect(screen.getByText(/measurable community benefits/)).toBeInTheDocument();
});
