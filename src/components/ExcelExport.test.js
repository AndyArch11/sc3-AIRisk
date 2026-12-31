// @vitest-environment node
import { afterEach, expect, test, vi } from 'vitest';
import { Workbook } from 'exceljs-community';
import { exportAIRisksToExcel } from './ExcelExport';

afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
});

test.each([
    {
        entries: [],
        expectedFirstCell: 'No AI Risk Assessment entries found',
    },
    {
        entries: [{ projectName: 'Sample project', projectDescription: 'Sample description' }],
        expectedFirstCell: 'AI Risk Details',
    },
])('exports a readable workbook for $entries', async ({ entries, expectedFirstCell }) => {
    const link = { click: vi.fn() };
    const body = { appendChild: vi.fn(), removeChild: vi.fn() };
    const createObjectURL = vi.fn(() => 'blob:test');
    const revokeObjectURL = vi.fn();
    const alert = vi.fn();
    vi.stubGlobal('document', { createElement: vi.fn(() => link), body });
    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL });
    vi.stubGlobal('alert', alert);

    await exportAIRisksToExcel(entries);

    expect(alert).not.toHaveBeenCalled();
    expect(link.click).toHaveBeenCalledOnce();
    expect(link.download).toMatch(/^SC3_AI_Risk_Assessment_Export_.*\.xlsx$/);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:test');
    const blob = createObjectURL.mock.calls[0][0];
    expect(blob.type).toBe('application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    const workbook = new Workbook();
    await workbook.xlsx.load(await blob.arrayBuffer());

    expect(workbook.worksheets.map(sheet => sheet.name)).toEqual([
        'AI Risk Assessment Guidance',
        'AI Risk Assessment Entries',
    ]);
    const guidance = workbook.getWorksheet('AI Risk Assessment Guidance');
    expect(guidance.getCell('A1').value).toBe('Topic');
    expect(guidance.getColumn(1).width).toBe(46);
    expect(guidance.getCell('A1').font.bold).toBe(true);
    expect(guidance.getColumn(2).alignment.wrapText).toBe(true);
    const guidanceRows = new Map();
    guidance.eachRow((row) => guidanceRows.set(row.getCell(1).value, row.getCell(2).value));
    expect(guidanceRows.get('Tool scope')).toContain('not the official NSW assessment');
    expect(guidanceRows.get('Unknown and N/A')).toContain('Unknown or unanswered is not low risk');
    expect(guidanceRows.get('Automated decision disclosures')).toContain('From 10 December 2026');
    expect(guidanceRows.get('EU AI Act timeline')).toContain('ai-act-service-desk.ec.europa.eu');
    expect(guidanceRows.get('Residual risk')).toContain('unlikely likelihood but significant impact');
    expect(guidanceRows.get('Ownership and review')).toContain('within six months');
    expect(guidanceRows.get('Agent control 1')).toContain('require a person to approve');
    expect(guidanceRows.get('Agentic misalignment, 2025')).toContain('fictional people and organisations');
    expect(guidanceRows.has('=== NSW AIAF Risk Levels ===')).toBe(false);

    const sheet = workbook.getWorksheet('AI Risk Assessment Entries');
    expect(sheet.getCell('A1').value).toBe(expectedFirstCell);
    expect(sheet.getCell('A1').font.bold).toBe(true);
    if (entries.length) {
        expect(sheet.getCell('A2').value).toBe('Project / System Name');
        expect(sheet.getCell('A3').value).toBe('Sample project');
        expect(sheet.getCell('B3').value).toBe('Sample description');
    }
});

test('exports answer statuses and preserves their explanations', async () => {
    const link = { click: vi.fn() };
    const body = { appendChild: vi.fn(), removeChild: vi.fn() };
    const createObjectURL = vi.fn(() => 'blob:test');
    vi.stubGlobal('document', { createElement: vi.fn(() => link), body });
    vi.stubGlobal('URL', { createObjectURL, revokeObjectURL: vi.fn() });
    vi.stubGlobal('alert', vi.fn());

    await exportAIRisksToExcel([
        {
            projectName: 'unknown',
            fairnessRisksIncompleteData: 'not-applicable',
            fairnessRisksIncompleteDataDetails: 'No training data',
            fairnessRisksPoorlyDefined: 'not-applicable',
            fairnessRisksNoMonitoring: 'unknown',
            fairnessRisksOutlierData: 'na',
            communityRisksNewOrExistingService: 'unclear',
        },
        { communityRisksNewOrExistingService: 'existing', fairnessRisksIncompleteData: 'very-low' },
    ]);

    const workbook = new Workbook();
    await workbook.xlsx.load(await createObjectURL.mock.calls[0][0].arrayBuffer());
    const sheet = workbook.getWorksheet('AI Risk Assessment Entries');
    const columns = new Map();
    sheet.getRow(2).eachCell((cell, index) => columns.set(cell.value, index));
    const cell = (row, label) => sheet.getCell(row, columns.get(label)).value;
    expect(cell(3, 'Project / System Name')).toBe('unknown');
    expect(cell(3, 'Inaccurate Data')).toBe('N/A');
    expect(cell(3, 'Inaccurate Data Details')).toBe('No training data');
    expect(cell(3, 'Undefined "Fairness"')).toBe('N/A - explanation needed');
    expect(cell(3, 'Unmonitored "Fairness"')).toBe('Unknown - review');
    expect(cell(3, 'Excluding Outlier Data')).toBe('Previous combined answer - clarification required');
    expect(cell(3, 'New or Existing Service')).toBe('Mid-range Risk');
    expect(cell(4, 'New or Existing Service')).toBe('Low Risk');
    expect(cell(4, 'Inaccurate Data')).toBe('very-low');
});
