import { fireEvent, render, screen, within } from '@testing-library/react';
import { vi } from 'vitest';
import App from './App';
import AIRiskInputForm from './components/AIRiskInputForm';

test('renders AI Risk app without crashing', () => {
  expect(() => {
    render(<App />);
  }).not.toThrow();

  expect(screen.getAllByText(/AI Risk/i).length).toBeGreaterThan(0);
});

test('places JSON backup actions before the assessment guidance', () => {
  render(<App />);
  const guidance = screen.getByText(/AI Risk Assessment Guidance and Preparation/);
  for (const name of ['Export JSON Backup', 'Import JSON Backup']) {
    expect(screen.getByRole('button', { name }).compareDocumentPosition(guidance) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  }
});

test.each(['Edg/120.0.0.0', 'Edge/18.0'])('does not show a performance warning for %s', (userAgent) => {
  const userAgentSpy = vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(userAgent);
  try {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'AI Risk Assessment Form' })).toBeInTheDocument();
    expect(screen.queryByText(/Microsoft Edge detected/)).not.toBeInTheDocument();
  } finally {
    userAgentSpy.mockRestore();
  }
});

test('shows the NIST terminology note beneath the framework link', () => {
  render(<App />);
  fireEvent.click(screen.getByText(/AI Risk Assessment Guidance and Preparation/));
  const note = screen.getByText(/NIST is updating its communications to use Super Intelligence/);
  const parentBullet = note.parentElement.closest('li');
  expect(within(parentBullet).getByRole('link', { name: 'NIST AI RMF' })).toBeInTheDocument();
  expect(within(note).getByRole('link', { name: 'Executive Order 14434' })).toHaveAttribute(
    'href',
    'https://www.govinfo.gov/content/pkg/FR-2026-10-02/html/2026-20321.htm'
  );
});

test('presents contextual guidance, agent controls and sourced examples', () => {
  render(<App />);
  fireEvent.click(screen.getByText(/AI Risk Assessment Guidance and Preparation/));

  expect(screen.getAllByText(/not the official NSW assessment/).length).toBeGreaterThan(0);
  expect(screen.getByText(/Unknown or unanswered is not low risk/)).toHaveTextContent(
    'Not applicable means the question does not apply'
  );
  expect(screen.getByText(/From 10 December 2026, APP entities/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Official EU AI Act timeline' })).toHaveAttribute(
    'href',
    'https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act'
  );
  expect(screen.getByRole('heading', { name: /Worked example/ })).toBeInTheDocument();
  expect(screen.getByText(/review is set within six months/)).toBeInTheDocument();
  expect(screen.getByText('Compare maturity models (optional)').parentElement).not.toHaveAttribute('open');

  fireEvent.click(screen.getByText(/AI Risk Considerations/));
  expect(screen.getByText(/require a person to approve sensitive disclosures/)).toBeVisible();
  fireEvent.click(screen.getByText(/Cautionary examples and simulated research/));
  expect(screen.getByText(/These experiments used fictional people and organisations/)).toBeVisible();
  expect(screen.getByRole('link', { name: 'Read the research' })).toHaveAttribute(
    'href',
    'https://www.anthropic.com/research/agentic-misalignment'
  );
});

test('uses the current date for each new assessment without changing a saved assessment date', () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 10, 15, 12));
  const originalScrollIntoView = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = vi.fn();

  try {
    const { container } = render(<App />);
    const field = (name) => container.querySelector(`[name="${name}"]`);
    fireEvent.click(screen.getByLabelText('Extended (All fields)'));
    expect(screen.getByLabelText('Assessed Date:')).toHaveValue('2026-11-15');
    fireEvent.change(field('projectName'), { target: { value: 'Date test' } });
    fireEvent.change(field('projectDescription'), { target: { value: 'Description' } });
    fireEvent.click(screen.getByRole('button', { name: 'Submit AI Risk Details' }));

    vi.setSystemTime(new Date(2026, 10, 16, 12));
    fireEvent.click(container.querySelector('.air-table-row'));
    fireEvent.click(screen.getByLabelText('Extended (All fields)'));
    expect(screen.getByLabelText('Assessed Date:')).toHaveValue('2026-11-15');
    fireEvent.click(screen.getByRole('button', { name: 'Update Entry' }));
    fireEvent.click(screen.getByRole('button', { name: /Add New Process/ }));
    fireEvent.click(screen.getByLabelText('Extended (All fields)'));
    expect(screen.getByLabelText('Assessed Date:')).toHaveValue('2026-11-16');
  } finally {
    vi.clearAllTimers();
    vi.useRealTimers();
    Element.prototype.scrollIntoView = originalScrollIntoView;
  }
});

test('preserves edited selections, resets new assessments, and keeps row identity when reordered', () => {
  vi.useFakeTimers();
  const originalScrollIntoView = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = vi.fn();

  try {
    const { container } = render(<App />);
    const field = (name) => container.querySelector(`[name="${name}"]`);

    fireEvent.change(field('projectName'), { target: { value: 'Example project' } });
    fireEvent.change(field('projectDescription'), { target: { value: 'Description' } });
    fireEvent.click(screen.getByLabelText('Extended (All fields)'));
    fireEvent.change(field('buyAI'), { target: { value: 'yes' } });
    fireEvent.click(screen.getByRole('button', { name: 'Submit AI Risk Details' }));

    const row = container.querySelector('.air-table-row');
    expect(within(row).getByText('yes')).toBeInTheDocument();
    fireEvent.click(row);
    fireEvent.click(screen.getByLabelText('Extended (All fields)'));
    expect(field('buyAI')).toHaveValue('yes');

    fireEvent.change(field('buyAI'), { target: { value: 'no' } });
    fireEvent.change(field('projectDescription'), { target: { value: 'Updated description' } });
    expect(field('buyAI')).toHaveValue('no');
    fireEvent.click(screen.getByRole('button', { name: 'Update Entry' }));
    expect(within(container.querySelector('.air-table-row')).getByText('no')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Add New Process/ }));
    expect(screen.getByLabelText('Basic (Essential fields only)')).toBeChecked();
    fireEvent.click(screen.getByLabelText('Extended (All fields)'));
    expect(field('buyAI')).toHaveValue('');

    fireEvent.change(field('projectName'), { target: { value: 'Example project' } });
    fireEvent.change(field('projectDescription'), { target: { value: 'Second assessment' } });
    fireEvent.change(field('buyAI'), { target: { value: 'yes' } });
    fireEvent.click(screen.getByRole('button', { name: 'Submit AI Risk Details' }));
    const [firstRow, secondRow] = container.querySelectorAll('.air-table-row');
    fireEvent.click(within(secondRow).getByTitle('Move Up'));
    const reorderedRows = container.querySelectorAll('.air-table-row');
    expect(reorderedRows[0]).toBe(secondRow);
    expect(reorderedRows[1]).toBe(firstRow);
    fireEvent.click(reorderedRows[0]);
    fireEvent.click(screen.getByLabelText('Extended (All fields)'));
    expect(field('buyAI')).toHaveValue('yes');
  } finally {
    vi.clearAllTimers();
    vi.useRealTimers();
    Element.prototype.scrollIntoView = originalScrollIntoView;
  }
});

test('lists community risk summary rows in question order', () => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByLabelText('Extended (All fields)'));
  const fieldset = container.querySelector('[name="communityRisksLinkageUnclear"]').closest('fieldset');
  const questions = [...fieldset.querySelectorAll('select[name^="communityRisks"]')];
  const labels = {
    communityRisksNewOrExistingService: 'New/Existing Service',
    communityRisksDiscriminationUnintendedBias: 'Discrimination/Bias',
    communityRisksLinkageUnclear: 'Unclear Linkage',
    communityRisksSinglePointOfFailure: 'Single Point of Failure',
    communityRisksHumanOversight: 'Human Oversight',
    communityRisksOverRelianceFalseAlert: 'Over-reliance/False Alerts',
    communityRisksExplainability: 'Explainability/Transparency',
    communityRisksBudgetOverrun: 'Budget/Cost Overrun',
    communityRisksNonAISystems: 'Non-AI Alternatives',
    communityRisksInformationCompliance: 'Privacy/Legal Compliance',
  };
  questions.forEach((question) => {
    const value = question.querySelector('option[value="high"]') ? 'high' : 'yes';
    fireEvent.change(question, { target: { value } });
  });

  const rows = [...fieldset.querySelectorAll('.air-risks-summary-table tbody tr')];
  expect(rows.map(row => row.querySelector('strong').textContent))
    .toEqual(questions.map(question => labels[question.name]));
});

test('omits legacy advisory options from new assessments', () => {
  const { container } = render(<App />);
  fireEvent.click(screen.getByLabelText('Extended (All fields)'));
  const fairnessFields = container.querySelectorAll('select[name^="fairnessRisks"]');
  expect(fairnessFields).toHaveLength(9);
  fairnessFields.forEach((field) => {
    expect(field.querySelector('option[value="na"]')).not.toBeInTheDocument();
    expect(field.querySelector('option[value="not-applicable"]')).toBeInTheDocument();
    expect(field.querySelector('option[value="very-low"]')).toBeInTheDocument();
  });
  const sensitiveFields = container.querySelectorAll('select[name^="privacyControlsSensitive"]:not([name="privacyControlsSensitiveData"])');
  expect(sensitiveFields).toHaveLength(10);
  sensitiveFields.forEach((field) => {
    expect(field.querySelector('option[value="na"]')).not.toBeInTheDocument();
    expect(field.querySelector('option[value="not-applicable"]')).toBeInTheDocument();
    expect(field.querySelector('option[value="very-low"]')).toHaveTextContent('> 50');
  });
  expect(container.querySelector('[name="elevatedRisk"] option[value="no-very-low"]')).not.toBeInTheDocument();
});

test('preserves and flags old combined answers until they are clarified', () => {
  const handleSubmit = vi.fn();
  const { container } = render(<AIRiskInputForm
    form={{ fairnessRisksIncompleteData: 'na', privacyControlsSensitiveChildren: 'na', elevatedRisk: 'no-very-low' }}
    editIndex={0}
    fieldsOpen
    setFieldsOpen={vi.fn()}
    handleChange={vi.fn()}
    handleSubmit={handleSubmit}
    handleCancel={vi.fn()}
  />);
  fireEvent.click(screen.getByLabelText('Extended (All fields)'));
  const fairness = container.querySelector('[name="fairnessRisksIncompleteData"]');
  const sensitive = container.querySelector('[name="privacyControlsSensitiveChildren"]');
  const residual = container.querySelector('[name="elevatedRisk"]');
  expect(fairness).toHaveValue('na');
  expect(sensitive).toHaveValue('na');
  expect(residual).toHaveValue('no-very-low');
  expect(fairness.selectedOptions[0]).toHaveTextContent('Previous answer');
  expect(sensitive.selectedOptions[0]).toHaveTextContent('Previous answer');
  expect(residual.selectedOptions[0]).toHaveTextContent('Previous answer');
  expect(screen.getByRole('region', { name: 'Assessment answer status' })).toHaveTextContent('3 combined answers to clarify');
  expect(fairness.querySelector('option[value="na"]')).not.toHaveTextContent('Previous very low or N/A answer');

  fireEvent.change(fairness, { target: { value: 'very-low' } });
  fireEvent.change(sensitive, { target: { value: 'not-applicable' } });
  fireEvent.change(residual, { target: { value: 'no-very-low-confirmed' } });
  expect(fairness.querySelector('option[value="na"]')).not.toBeInTheDocument();
  expect(sensitive.querySelector('option[value="na"]')).not.toBeInTheDocument();
  expect(residual.querySelector('option[value="no-very-low"]')).not.toBeInTheDocument();
  fireEvent.submit(container.querySelector('form'));
  expect(handleSubmit).toHaveBeenCalledWith(expect.objectContaining({
    fairnessRisksIncompleteData: 'very-low',
    privacyControlsSensitiveChildren: 'not-applicable',
    elevatedRisk: 'no-very-low-confirmed',
  }));
});
