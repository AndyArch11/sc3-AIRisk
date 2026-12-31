import React from "react";
import BackToTopButton from "./BackToTopButton";
import { assessmentGuidance } from "./assessmentGuidance";
import "./AIRisk.css";

const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

const AIRiskIntro = () => {
    return (
        <>
            <details className="air-intro-details">
            <summary className="air-intro-summary">
                📚 AI Risk Assessment Guidance and Preparation
            </summary>

            <p><i>AI Risk Management:</i> {assessmentGuidance.overview}</p>
            <p>Generative AI in particular poses unique challenges and risks, including the potential for misuse, bias, misinformation, data exfiltration, and unintended consequences. Organisations must be proactive in addressing these risks through comprehensive risk management strategies.</p>
            <p><cite>Responsible AI helps align AI design, development, and uses with intended aim and values. It emphasises human centricity, social responsibility, and sustainability</cite> (NIST - paraphrased).</p>
            <p>Due to the potential impact on an organisation&apos;s reputation and operations that AI can have, AI governance is now an executive level leadership issue, not simply an operational one.</p>
            <h4>Start here</h4>
            <ol>
                {assessmentGuidance.start.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <p>{assessmentGuidance.scope}</p>
            <h4>Worked example: assessing a customer-service assistant</h4>
            <p>This example illustrates a risk assessment; it is not an automatic rating or approval.</p>
            <ul>
                {assessmentGuidance.workedExample.map(([label, detail]) => (
                    <li key={label}><strong>{label}:</strong> {detail}</li>
                ))}
            </ul>
            <div>
                <p>Also see:</p>
                <ul>
                    <li><em><a href="https://www.iso.org/standard/77304.html" target="_blank" rel="noopener noreferrer" className="air-link">ISO/IEC 23894:2023</a></em>{" "} Information technology — Artificial intelligence — Guidance on risk management</li>
                    <li><em><a href="https://www.iso.org/standard/65694.html" target="_blank" rel="noopener noreferrer" className="air-link">ISO 31000:2018</a></em>{" "} Risk management — Guidelines</li>
                    <li><em><a href="https://www.iso.org/standard/56641.html" target="_blank" rel="noopener noreferrer" className="air-link">ISO/IEC 38507:2022</a></em>{" "} Information technology — Governance of IT — Governance implications of the use of artificial intelligence by organisations</li>
                    <li><em><a href="https://www.iso.org/standard/42001" target="_blank" rel="noopener noreferrer" className="air-link">ISO/IEC 42001:2023</a></em>{" "} Information technology — Artificial intelligence — Management system</li>
                    <li><em><a href="https://www.iso.org/standard/42005" target="_blank" rel="noopener noreferrer" className="air-link">ISO/IEC 42005:2025</a></em>{" "} Information technology — Artificial intelligence (AI) — AI system impact assessment</li>
                    <li><em><a href="https://www.iso.org/standard/81118.html" target="_blank" rel="noopener noreferrer" className="air-link">ISO/IEC 5338:2023</a></em>{" "} Information technology — Artificial intelligence — AI system life cycle processes</li>
                    <li><em><a href="https://www.iso.org/standard/81120.html" target="_blank" rel="noopener noreferrer" className="air-link">ISO/IEC 5339:2024</a></em>{" "} Information technology — Artificial intelligence — Guidance for AI applications</li>
                    <li><em><a href="https://www.nist.gov/itl/ai-risk-management-framework" target="_blank" rel="noopener noreferrer" className="air-link">NIST AI RMF</a></em>{" "} AI Risk Management Framework
                        <ul>
                            <li>NIST is updating its communications to use Super Intelligence (SI) terminology, following the Trump administration&apos;s <a href="https://www.govinfo.gov/content/pkg/FR-2026-10-02/html/2026-20321.htm" target="_blank" rel="noopener noreferrer" className="air-link">Executive Order 14434</a>. Historical documents may retain AI terminology. NIST has released a draft SI RMF 2.0.</li>
                        </ul>
                    </li>
                    <li><em><a href="https://www.europarl.europa.eu/thinktank/en/document/EPRS_BRI(2021)698792" target="_blank" rel="noopener noreferrer" className="air-link">EU AI Act</a></em>{" "} European Union regulation on AI</li>
                    <li><em><a href="https://www.nsw.gov.au/nsw-government/digital-nsw/strategy-policy-assurance/artificial-intelligence/ai-governance/nsw-ai-assessment-framework" target="_blank" rel="noopener noreferrer" className="air-link">NSW AIAF</a></em>{" "} Artificial Intelligence Assessment Framework
                        <ul>
                            <li>The public guidance is available online; the assessment platform is for NSW Government agencies. See the official guidance for registration, review and any controlled offline pathway.</li>
                        </ul>
                    </li>
                    <li><em><a href="https://www.forgov.qld.gov.au/information-technology/queensland-government-enterprise-architecture-qgea/qgea-directions-and-guidance/qgea-policies-standards-and-guidelines/faira-framework" target="_blank" rel="noopener noreferrer" className="air-link">FAIRA</a></em>{" "} Queensland Govt Enterprise Architecture (QGEA) Foundational artificial intelligence risk assessment framework based on Australia&apos;s AI Ethics Principles</li>
                </ul>
                <p>Additional resources can be found at:</p>
                <ul>
                    <li><em><a href="https://www.iso.org/standard/74296.html" target="_blank" rel="noopener noreferrer" className="air-link">ISO/IEC 22989:2022</a></em>{" "} Information technology — Artificial intelligence — Artificial intelligence concepts and terminology</li>
                    <li><em><a href="https://www.iso.org/standard/77608.html" target="_blank" rel="noopener noreferrer" className="air-link">ISO/IEC TR 24028:2020</a></em>{" "} Information technology — Artificial intelligence — Overview of trustworthiness in artificial intelligence</li>
                    <li><em><a href="https://oecd.ai/en/ai-principles" target="_blank" rel="noopener noreferrer" className="air-link">OECD AI Principles</a></em>{" "} </li>
                    <li><em><a href="https://standards.ieee.org/wp-content/uploads/import/documents/other/ead_v2.pdf" target="_blank" rel="noopener noreferrer" className="air-link">IEEE Ethically Aligned Design</a></em>{" "} </li>
                    <li><em><a href="https://www.industry.gov.au/publications/australias-artificial-intelligence-ethics-principles/australias-ai-ethics-principles" target="_blank" rel="noopener noreferrer" className="air-link">Australia&apos;s AI Ethics Principles</a></em>{" "} </li>
                    <li><em><a href="https://www.finance.gov.au/government/public-data/data-and-digital-ministers-meeting/national-framework-assurance-artificial-intelligence-government" target="_blank" rel="noopener noreferrer" className="air-link">National framework for the assurance of artificial intelligence in government</a></em>{" "} Australian Government national framework for AI</li>
                    <li><em><a href="https://ovic.vic.gov.au/privacy/resources-for-organisations/artificial-intelligence-understanding-privacy-obligations/" target="_blank" rel="noopener noreferrer" className="air-link">AI - Understanding Privacy Obligations</a></em>{" "} Victorian Government Information Commissioner AI privacy guidance</li>
                    <li><em><a href="https://www.treasury.sa.gov.au/Our-services/ict-digital-cyber-security/policies-and-guidelines/artificial-intelligence" target="_blank" rel="noopener noreferrer" className="air-link">Guideline for the use of Large Language Model AI Tools and Utilities</a></em>{" "} South Australian Government AI guidelines for LLMs</li>
                    <li><em><a href="https://research.csiro.au/ss/science/projects/responsible-ai-pattern-catalogue/" target="_blank" rel="noopener noreferrer" className="air-link">CSIRO Responsible AI Pattern Catalogue</a></em>{" "} </li>
                    <li><em><a href="https://www.digital.gov.au/policy/ai/pilot-ai-assurance-framework" target="_blank" rel="noopener noreferrer" className="air-link">Risk assessment for use of AI</a></em>{" "} Australian Government AI Assurance Framework</li>
                    <li><em><a href="https://www.microsoft.com/en-us/ai/tools-practices" target="_blank" rel="noopener noreferrer" className="air-link">Responsible AI Tools and Practices</a></em>{" "} Microsoft&apos;s Responsible AI Impact Assessment Template and tools</li>
                    <li><em><a href="https://www.saif.google/secure-ai-framework" target="_blank" rel="noopener noreferrer" className="air-link">Google SAIF</a></em>{" "} Secure AI Framework</li>
                    <li><em><a href="https://www.mitre.org/news-insights/publication/sensible-regulatory-framework-ai-security" target="_blank" rel="noopener noreferrer" className="air-link">MITRE - A Sensible Regulatory Framework for AI Security</a></em>{" "} </li>
                    <li><em><a href="https://atlas.mitre.org/" target="_blank" rel="noopener noreferrer" className="air-link">MITRE Atlas</a></em>{" "} Adversarial Threat Landscape for Artificial Intelligence Systems</li>
                    <li><em><a href="https://genai.owasp.org/#" target="_blank" rel="noopener noreferrer" className="air-link">OWASP GenAI Security Project</a></em>{" "} OWASP Top 10 threats for Large Language Models and AI Agents</li>
                </ul>
                
                <h4>🧭 NIST AI RMF: Four Core Functions</h4>
                <ul>
                    <li><strong>Govern:</strong> A culture of risk management is cultivated and present</li>
                    <li><strong>Map:</strong> Context is recognised and risks related to context are identified</li>
                    <li><strong>Measure:</strong> Identified risks are assessed, analysed, or tracked</li>
                    <li><strong>Manage:</strong> Risks are prioritised and acted upon based on a projected impact</li>
                </ul>
                <p>NIST AI RMF 1.0 characteristics of a trustworthy AI system:</p>
                <ul>
                    <li><strong>Valid and Reliable:</strong> The system should perform as intended across a range of conditions, with minimal failure or inconsistency. This includes rigorous testing and validation during development and ongoing monitoring post-deployment.</li>
                        <li><strong>Safe:</strong> AI systems must operate without causing unintentional harm. This involves anticipating and preventing behaviours that could lead to accidents or system failures.</li>
                        <li><strong>Secure and Resilient:</strong> Systems should be robust against adversarial threats, tampering, and cyberattacks. This includes protections against data poisoning, model inversion, or unauthorised model manipulation.</li>
                        <li><strong>Explainable and Interpretable:</strong> Users and decision-makers must be able to interpret AI outputs and the rationale behind them. This is especially important in regulated industries or high-risk decision contexts.</li>
                        <li><strong>Privacy Enhanced:</strong> AI must respect data privacy throughout its lifecycle, incorporating methods like differential privacy, data minimisation, and secure data handling practices.</li>
                        <li><strong>Fair with Harmful Bias Managed:</strong> The system should avoid discriminatory outcomes by being tested and tuned to reduce bias across data, algorithms, and outputs.</li>
                    <li><strong>Accountable and Transparent:</strong> Stakeholders should understand how decisions are made and be able to audit the system&apos;s design and outcomes. Transparency fosters accountability across the AI supply chain.</li>
                </ul>
                <p><em>Note:</em> Risk management should be continuous, timely, and performed throughout the AI system lifecycle dimensions. AI RMF Core functions should be carried out in a way that reflects diverse and multidisciplinary perspectives, potentially including the views of AI actors outside the organisation.</p>

                {/* ISO/IEC controls summary */}
                <h4>🧩 ISO/IEC AI Controls (summary)</h4>
                <ul>
                    <li><strong>Governance & leadership:</strong> AI policy, scope, roles, accountability, competence (ISO/IEC 42001, 38507).</li>
                    <li><strong>Risk management process:</strong> identify, analyse, evaluate, treat, accept, and communicate AI risks (ISO/IEC 23894, 31000).</li>
                    <li><strong>Lifecycle processes:</strong> plan, design, develop, verify/validate, deploy, operate, maintain, retire (ISO/IEC 5338).</li>
                    <li><strong>Impact assessment:</strong> conduct/document AI impact assessments and stakeholder engagement (ISO/IEC 42005).</li>
                    <li><strong>Data governance:</strong> data quality, lineage, provenance, access, retention/deletion, PII handling (ISO/IEC 42001, 23894).</li>
                    <li><strong>Model development & TEVV:</strong> requirements, datasets, testing, bias checks, performance criteria, reproducibility (ISO/IEC 23894, 5338).</li>
                    <li><strong>Security & resilience:</strong> threat modelling, controls, monitoring, incident response, supply chain (ISO/IEC 23894; align with 27001).</li>
                    <li><strong>Privacy-by-design:</strong> minimisation, appropriate notice and consent where required, DPIA alignment, de-identification safeguards (ISO/IEC 23894, 42001).</li>
                    <li><strong>Fairness & bias:</strong> metrics, mitigation strategies, and ongoing monitoring (ISO/IEC 23894).</li>
                    <li><strong>Transparency & documentation:</strong> intended use, limitations, user guidance, logs, change history (ISO/IEC 42001, 23894).</li>
                    <li><strong>Human oversight:</strong> roles, approval gates, intervention/rollback procedures (ISO/IEC 42001, 23894).</li>
                    <li><strong>Operations & monitoring:</strong> KPIs, drift detection, logging, incident/problem management, continual improvement (ISO/IEC 42001).</li>
                    <li><strong>Third parties:</strong> supplier due diligence, contracts/SLAs, monitoring of provided models/data (ISO/IEC 42001, 23894).</li>
                    <li><strong>Compliance & audit:</strong> internal audits, nonconformity handling, corrective actions, management review (ISO/IEC 42001).</li>
                </ul>

                 <h4>🇦🇺 Australia&apos;s AI Ethics Principles</h4>
                <ul>
                    <li><strong>Human, social and environmental wellbeing:</strong> AI systems should benefit individuals, society and the environment.</li>
                    <li><strong>Human-centred values:</strong> AI systems should respect human rights, diversity, and the autonomy of individuals.</li>
                    <li><strong>Fairness:</strong> AI systems should be inclusive and accessible, and should not involve or result in unfair discrimination against individuals, communities or groups.</li>
                    <li><strong>Privacy protection and security:</strong> AI systems should respect and uphold privacy rights and data protection, and ensure the security of data.</li>
                    <li><strong>Reliability and safety:</strong> AI systems should reliably operate in accordance with their intended purpose.</li>
                    <li><strong>Transparency and explainability:</strong> There should be transparency and responsible disclosure so people can understand when they are being significantly impacted by AI, and can find out when an AI system is engaging with them.</li>
                    <li><strong>Contestability:</strong> When an AI system significantly impacts a person, community, group or environment, there should be a timely process to allow people to challenge the use or outcomes of the AI system.</li>
                    <li><strong>Accountability:</strong> People responsible for the different phases of the AI system lifecycle should be identifiable and accountable for the outcomes of the AI systems, and human oversight of AI systems should be enabled.</li>
                </ul>
                <p>Some of these characteristics may require trade-offs (e.g., between privacy and explainability), and organisations must carefully consider these trade-offs when designing and deploying AI systems.</p>

                <p>The NSW Ethical Principles for the use of AI is similar to the national one:</p>
                <ul>
                    <li><strong>Community Benefit:</strong> AI must prioritise community outcomes, ensuring alignment with laws, minimising harm, and maximising benefit</li>
                    <li><strong>Fairness:</strong> Use of AI will be fair, ensuring not to perpetuate bias and inequality by leveraging diverse representative datasets, monitoring performance, and using rigorous data governance</li>
                    <li><strong>Privacy and Security:</strong> Ensure secure, transparent, compliant data use, and adhere to the NSW PPIP ACT preserving public trust</li>
                    <li><strong>Transparency:</strong> The use of AI will be transparent, allowing concerns to be raised and addressed. NSW GIPA Act compliant, cyber secure and ethical</li>
                    <li><strong>Accountability:</strong> Decision-making remains the responsibility of organisations and Responsible Offices</li>
                </ul>
                
                <h5>Australian Privacy Principles (APPs)</h5>
                <p>{assessmentGuidance.privacy} The 13 principles cover handling of personal information, including access and correction. See <a href="https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/small-business" target="_blank" rel="noopener noreferrer">OAIC guidance on small businesses</a>.</p>

                
                <h5>Privacy Impact Assessments (PIA)</h5>                
                <p>Multiple Australian jurisdictions advise undertaking a Privacy Impact Assessment (PIA) when developing or deploying AI systems to identify and mitigate potential privacy risks.</p>
                <p>{assessmentGuidance.automatedDecisions} See <a href="https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-1-app-1-open-and-transparent-management-of-personal-information" target="_blank" rel="noopener noreferrer">OAIC APP 1 guidance</a>.</p>

                <ul>
                    <li><em>Australian Privacy Foundation:</em> <a href="https://privacy.org.au/policies/pia/" target="_blank" rel="noopener noreferrer">Privacy Impact Assessments</a></li>
                    <li><em>Office of the Australian Information Commissioner (OAIC):</em> <a href="https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/privacy-impact-assessments" target="_blank" rel="noopener noreferrer">🇦🇺 Privacy impact assessments</a></li>
                    <li><em>Office of the Information Commissioner Queensland:</em> <a href="https://www.oic.qld.gov.au/guidelines/for-government/guidelines-privacy-principles/privacy-impact-assessments/overview-privacy-impact-assessment-process" target="_blank" rel="noopener noreferrer"> QLD - Privacy Impact Assessments</a></li>
                    <li><em>Information and Privacy Commission NSW:</em> <a href="https://www.ipc.nsw.gov.au/resources/guide-guide-privacy-impact-assessments-nsw" target="_blank" rel="noopener noreferrer">NSW - Guide to Privacy Impact Assessments</a></li>
                    <li><em>Information Commissioner Northern Territory:</em> <a href="https://infocomm.nt.gov.au/resources/guidelines/5.-privacy-protection/Privacy-Privacy-Impact-Assessment.pdf" target="_blank" rel="noopener noreferrer">NT - Privacy Impact Assessment Guidelines</a></li>
                    <li><em>Government of South Australia:</em> <a href="https://www.archives.sa.gov.au/managing-information/privacy-in-south-australia/privacy-impact-assessment-guideline" target="_blank" rel="noopener noreferrer">SA - Privacy Impact Assessment Guideline</a></li>
                    <li><em>Office of the Victorian Information Commissioner (OVIC):</em> <a href="https://ovic.vic.gov.au/privacy/resources-for-organisations/privacy-impact-assessment/" target="_blank" rel="noopener noreferrer">VIC - Privacy Impact Assessment Guide</a></li>
                    <li><em>Office of the Information Commissioner Western Australia:</em> <a href="https://www.wa.gov.au/organisation/office-of-the-information-commissioner/privacy-impact-assessment-pias" target="_blank" rel="noopener noreferrer">WA - Privacy Impact Assessments</a></li>
                </ul>
                <p>Tasmania refers back to OAIC for Privacy Impact Assessments.</p>
                <p>Also see:</p>
                <ul>
                    <li><em>GDPR:</em> <a href="https://gdpr.eu/data-protection-impact-assessment-template/" target="_blank" rel="noopener noreferrer">🇪🇺 Data Protection Impact Assessment (DPIA)</a></li>
                    <li><em>New Zealand Privacy Commissioner:</em> <a href="https://www.privacy.org.nz/responsibilities/privacy-impact-assessments/" target="_blank" rel="noopener noreferrer">🇳🇿 Privacy Impact Assessments</a></li>
                </ul>

                <h4>🇪🇺 EU AI Act</h4>
                <p>{assessmentGuidance.eu} Check applicability and duties with qualified advisers; category labels used in this tool are not EU legal classifications.</p>
                <p>{assessmentGuidance.euTimeline} <a href="https://ai-act-service-desk.ec.europa.eu/en/ai-act/timeline/timeline-implementation-eu-ai-act" target="_blank" rel="noopener noreferrer">Official EU AI Act timeline</a>.</p>

                <h4>🔄 Framework Comparison and Alignment</h4>
                <p>This thematic comparison is illustrative, not a clause-by-clause equivalence or compliance checklist; duties vary by jurisdiction, role and application date.</p>
                <div className="air-framework-comparison-table-wrapper">
                    <div className="air-framework-comparison-table-scroll">
                        <table className="air-framework-comparison-table">
                            <thead>
                                <tr>
                                    <th className="air-ai-risk-level-table-header">NIST AI RMF Characteristics</th>
                                    <th className="air-ai-risk-level-table-header">ISO/IEC 23894:2023<br/>(AI Risk Management)</th>
                                    <th className="air-ai-risk-level-table-header">ISO/IEC 42001:2023<br/>(AI Management System)</th>
                                    <th className="air-ai-risk-level-table-header">ISO/IEC 42005:2025<br/>(AI Impact Assessment)</th>
                                    <th className="air-ai-risk-level-table-header">EU AI Act Categories</th>
                                    <th className="air-ai-risk-level-table-header">Australia&apos;s AI Ethics Principles</th>
                                    <th className="air-ai-risk-level-table-header">NSW Ethical Principles</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className="air-ai-risk-level-table-cell"><strong>Valid and Reliable</strong><br/>Performance as intended with minimal failure</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Risk Identification</strong><br/>Identify AI-specific risks throughout lifecycle</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Performance Monitoring</strong><br/>Monitor AI system performance and effectiveness</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Impact Evaluation</strong><br/>Assess impacts on stakeholders and systems</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>High Risk Requirements</strong><br/>Technical documentation, audits, registration</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Reliability and Safety</strong><br/>Operate in accordance with intended purpose</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Community Benefit</strong><br/>Prioritise community outcomes, minimise harm</td>
                                </tr>
                                <tr>
                                    <td className="air-ai-risk-level-table-cell"><strong>Safe</strong><br/>Operate without causing unintentional harm</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Risk Treatment</strong><br/>Implement controls to mitigate AI risks</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Risk Management</strong><br/>Systematic approach to managing AI risks</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Safety Assessment</strong><br/>Evaluate potential harms and safety measures</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Prohibited Practices</strong><br/>Unacceptable risk AI systems banned</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Human, Social and Environmental Wellbeing</strong><br/>Benefit individuals, society and environment</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Community Benefit</strong><br/>Ensure alignment with laws, maximise benefit</td>
                                </tr>
                                <tr>
                                    <td className="air-ai-risk-level-table-cell"><strong>Secure and Resilient</strong><br/>Robust against adversarial threats</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Security Controls</strong><br/>Protect AI systems from threats and attacks</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Information Security</strong><br/>Ensure confidentiality, integrity, availability</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Security Impact</strong><br/>Assess cybersecurity and resilience risks</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Risk Management</strong><br/>Security measures for high-risk systems</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Privacy Protection and Security</strong><br/>Uphold privacy rights and data protection</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Privacy and Security</strong><br/>Secure, transparent, compliant data use</td>
                                </tr>
                                <tr>
                                    <td className="air-ai-risk-level-table-cell"><strong>Explainable and Interpretable</strong><br/>Users can interpret AI outputs and rationale</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Transparency</strong><br/>Document AI decision-making processes</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Transparency and Documentation</strong><br/>Maintain records of AI system design and operation</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Explainability Assessment</strong><br/>Evaluate interpretability for stakeholders</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Transparency Obligations</strong><br/>Disclosure requirements for AI interaction</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Transparency and Explainability</strong><br/>Understand when significantly impacted by AI</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Transparency</strong><br/>Allow concerns to be raised and addressed</td>
                                </tr>
                                <tr>
                                    <td className="air-ai-risk-level-table-cell"><strong>Privacy Enhanced</strong><br/>Respect data privacy throughout lifecycle</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Privacy Risk Management</strong><br/>Address privacy risks in AI systems</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Data Governance</strong><br/>Manage data quality, privacy, and protection</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Privacy Impact</strong><br/>Assess data handling and privacy risks</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Data Governance</strong><br/>Requirements for data quality and management</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Privacy Protection and Security</strong><br/>Ensure security of data</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Privacy and Security</strong><br/>Adhere to the NSW PPIP Act, preserve public trust</td>
                                </tr>
                                <tr>
                                    <td className="air-ai-risk-level-table-cell"><strong>Fair with Harmful Bias Managed</strong><br/>Avoid discriminatory outcomes</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Fairness and Bias</strong><br/>Identify and mitigate bias risks</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Fairness Controls</strong><br/>Prevent discriminatory outcomes</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Fairness Impact</strong><br/>Assess potential for bias and discrimination</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Non-discrimination</strong><br/>Prevent biased outcomes in high-risk systems</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Fairness</strong><br/>Inclusive, accessible, no unfair discrimination</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Fairness</strong><br/>Prevent bias and inequality through diverse datasets</td>
                                </tr>
                                <tr>
                                    <td className="air-ai-risk-level-table-cell"><strong>Accountable and Transparent</strong><br/>Understand decision-making, audit design</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Accountability Framework</strong><br/>Define roles and responsibilities for AI risks</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Accountability and Governance</strong><br/>Establish clear roles and oversight</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Accountability Assessment</strong><br/>Evaluate governance and responsibility structures</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Human Oversight</strong><br/>Required for high-risk AI systems</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Accountability</strong><br/>Identifiable responsibility for AI outcomes</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Accountability</strong><br/>Decision-making remains organisational responsibility</td>
                                </tr>
                                <tr>
                                    <td className="air-ai-risk-level-table-cell"><strong>Govern Function</strong><br/>Culture of risk management</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Risk Governance</strong><br/>Integrate AI risk into organisational governance</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Management System</strong><br/>Systematic governance framework for AI</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Governance Impact</strong><br/>Assess organisational governance structures</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>European AI Board</strong><br/>Governance and enforcement structure</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Human-centred Values</strong><br/>Respect human rights and autonomy</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Transparency</strong><br/>NSW GIPA Act compliant, cyber secure and ethical</td>
                                </tr>
                                <tr>
                                    <td className="air-ai-risk-level-table-cell"><strong>Map, Measure, Manage</strong><br/>Identify, assess, and act on risks</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Risk Process</strong><br/>Continuous risk identification, analysis, evaluation</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Continuous Improvement</strong><br/>Monitor, measure, and improve AI systems</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Impact Assessment Process</strong><br/>Systematic evaluation of AI system impacts</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Risk Assessment</strong><br/>Mandatory for high-risk systems</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Contestability</strong><br/>Process to challenge AI use or outcomes</td>
                                    <td className="air-ai-risk-level-table-cell"><strong>Community Benefit</strong><br/>Monitor performance and governance</td>
                                </tr>
                            </tbody>
                        </table>
                        <p></p>
                    </div>
                </div>
                <p><em>Note:</em> While these frameworks use different terminology and approaches, they share common objectives around ensuring AI systems are safe, fair, transparent, accountable, and beneficial to society. Organisations should consider how these frameworks complement each other when developing AI governance strategies.</p>

                <details>
                    <summary className="air-intro-summary">
                    ⚠️ AI Risk Considerations
                    </summary>
                    <div className="air-intro-card-container">
                        <h4>⚠️ Core Risks Associated with AI</h4>
                        <ul>
                            <li><strong>Bias and Discrimination:</strong> AI systems can inadvertently perpetuate or amplify biases present in training data, leading to unfair treatment of individuals or groups.
                                <ul>
                                    <li><strong>Mitigation:</strong> Bias detection/correction, diverse datasets, inclusive design, monitor metrics and feedback for drift/bias.</li>
                                </ul>
                            </li>
                            <li><strong>Lack of Transparency:</strong> Many AI models operate as &quot;black boxes,&quot; making it difficult to understand their decision-making processes and increasing the risk of unintended consequences.
                                <ul>
                                    <li><strong>Mitigation:</strong> Explainable AI, interpretable models, visualisation tools, clear documentation, stakeholder communication.</li>
                                </ul>
                            </li>
                            <li><strong>Data Privacy:</strong> AI systems often require large amounts of data, raising concerns about the privacy and security of sensitive information.
                                <ul>
                                    <li><strong>Mitigation:</strong> Data minimisation, encryption, access controls, monitoring/logging, privacy audits, differential privacy, federated learning, filtering/obfuscation of PII, data masking, access controls, clear data rules, retention/deletion policies.</li>
                                    <li><strong>Accountability:</strong> Clear frameworks, defined roles, staff training on ethics/risk/compliance.</li>
                                </ul>
                            </li>
                            <li><strong>Accountability:</strong> Determining who is responsible for the actions and decisions made by AI systems can be challenging, particularly in cases of harm or legal disputes.
                                <ul>
                                    <li><strong>Mitigation:</strong> Clear lines of accountability, defined roles for developers/operators/users, tracking/reporting performance, remediation processes, user feedback/grievance mechanisms.</li>
                                </ul>
                            </li>
                            <li><strong>Regulatory Compliance:</strong> Ensuring AI systems comply with relevant laws, regulations, and industry standards is essential for mitigating legal and reputational risks.
                                <ul>
                                    <li><strong>Mitigation:</strong> Stay informed on legal/regulatory developments, regular audits/assessments, reporting/handling violations, note EU AI Act fines.</li>
                                </ul>
                            </li>
                            <li><strong>Security Threats:</strong> AI systems can be vulnerable to various security threats, including adversarial attacks, data poisoning, and model inversion.
                                <ul>
                                    <li><strong>Mitigation:</strong> Treat as critical systems, robust security (encryption, access controls, assessments), monitor access/logs, stay informed on threats, incident response plans.</li>
                                </ul>
                            </li>
                            <li><strong>Ethical Use:</strong> Ensuring AI systems are used ethically and responsibly is critical for maintaining trust and accountability.
                                <ul>
                                    <li><strong>Mitigation:</strong> Clear ethical guidelines/principles, monitor/evaluate ethical implications, stakeholder engagement, human-in-the-loop accountability.</li>
                                </ul>
                            </li>
                        </ul>

                        <h4>💡Additional AI Risk Assessment Considerations</h4>
                        <ul>
                            <li><strong>Environmental Impact:</strong> Assess energy consumption and carbon footprint of AI systems, especially large models.</li>
                            <li><strong>Supply Chain Risks:</strong> Consider risks from third-party vendors, open-source components, and dependencies in the AI supply chain.</li>
                            <li><strong>Resilience & Business Continuity:</strong> Plan for AI system failures, disaster recovery, and maintaining operations during outages.</li>
                            <li><strong>Human Factors & Change Management:</strong> Address user adoption, training, resistance to change, and workforce impact.</li>
                            <li><strong>Explainability for Non-Technical Stakeholders:</strong> Ensure AI decisions can be explained to business users, regulators, and the public.</li>
                            <li><strong>Adversarial Robustness:</strong> Evaluate how AI systems handle adversarial inputs and attacks.</li>
                            <li><strong>Monitoring for Unintended Consequences:</strong> Track for emergent behaviours, misuse, or negative societal impacts over time.</li>
                            <li><strong>Interoperability & Integration:</strong> Consider how AI systems interact with existing IT infrastructure and other AI systems.</li>
                            <li><strong>End-of-Life Planning:</strong> Define processes for decommissioning AI systems, data retention, and knowledge transfer.</li>
                            <li><strong>User Consent & Awareness:</strong> Inform users where appropriate or required and obtain valid consent where applicable; privacy obligations depend on the circumstances and jurisdiction.</li>
                            <li><strong>Localisation & Cultural Sensitivity:</strong> Adapt AI systems for different languages, regions, and cultural contexts.</li>
                            <li><strong>Accessibility:</strong> Ensure AI systems are usable by people with disabilities.</li>
                            <li><strong>Reproducibility:</strong> Ensure AI models and results can be consistently reproduced.</li>
                            <li><strong>Stochasticity:</strong> Address the inherent randomness in AI model outputs and its implications for reliability and trust.</li>
                            <li><strong>Litigation Risks:</strong> Consider potential legal challenges and liabilities arising from AI system decisions and actions.</li>
                            <li><strong>Intellectual Property Risks:</strong> Assess risks related to copyright, patent infringement, and trade secrets in AI development and deployment.</li>
                            <li><strong>Vendor Risks:</strong> Evaluate risks associated with third-party vendors providing AI tools, data, or services.</li>
                            <li><strong>Embedded Risks:</strong> Consider risks related to using AI embedded within other applications or services.</li>
                            <li><strong>Trust Risks:</strong> Assess risks related to user trust in AI systems, including transparency, reliability, and ethical considerations.</li>
                            <li><strong>Capability Risks:</strong> Evaluate risks related to the expectations vs the limitations and capabilities of AI systems, including performance, scalability, and adaptability.</li>
                        </ul>
                        <h4>AI agents and tools</h4>
                        <p>{assessmentGuidance.agents}</p>
                        <ul>
                            {assessmentGuidance.agentControls.map((control) => <li key={control}>{control}</li>)}
                        </ul>

                        <h4>🕵️‍♂️ Most Common AI Risk Management Challenges</h4>
                        <ul>
                            <li><strong>Shadow AI:</strong> Unmanaged and uncontrolled AI systems operating outside official channels, bypassing corporate security and monitoring tools.</li>
                            <li><strong>Model Sprawl:</strong> Proliferation of multiple AI models without proper governance, leading to inconsistencies and increased risk. Each update may change behaviour or introduce new biases.</li>
                            <li><strong>Observability Gaps:</strong> Lack of visibility into AI decision-making and outcomes, plus the challenge of managing massive data volumes, making it hard to identify and address issues.</li>
                            <li><strong>Compliance Tracking Across Jurisdictions:</strong> Difficulty ensuring AI systems comply with varying regulations and standards across global markets and regions.</li>
                            <li><strong>Rate of Change:</strong> The rapid pace of AI development and deployment can outstrip an organisation&apos;s ability to manage risks effectively.</li>
                        </ul>
                    </div>
                </details>

                <h4>🛠️ Steps to Operationalise an AI Risk Framework</h4>
                <ol>
                    <li><strong>🏛️ Establish Governance</strong>
                        <ul>
                            <li>Create a cross-functional AI governance group (executive sponsorship, IT, security, legal, compliance, ethics, privacy, business units)</li>
                            <li>Define roles and responsibilities for AI risk management</li>
                            <li>Develop and document AI risk management policies and procedures</li>
                            <li>Define AI risk tolerance levels and acceptance criteria</li>
                            <li>Define what AI tools employees can and can&apos;t use</li>
                            <li>Specify data allowed for training and inference</li>
                            <li>Define acceptable and prohibited AI use cases</li>
                            <li>Set approval requirements for deployment</li>
                            <li>Determine when human oversight is required</li>
                            <li>Set budget caps for AI usage</li>
                            <li>Schedule AI impact assessments</li>
                            <li>Establish citation rules for AI-generated content</li>
                        </ul>
                    </li>
                    <li><strong>📦 Inventory AI Systems and Assets</strong>
                        <ul>
                            <li>Create an AI model registry or Bill of Materials (BOM)</li>
                            <li>Track version, change history, approvals</li>
                            <li>Document purpose, ownership, stakeholders, training data, inputs/outputs, deployment status</li>
                            <li>Record cost, resource requirements, business benefits, validation, value proposition</li>
                            <li>Note vulnerabilities, limitations, security concerns, regulatory/compliance requirements</li>
                        </ul>
                    </li>
                    <li><strong>🗺️ Map and Prioritise Risks</strong>
                        <ul>
                            <li>Select AI risk framework (e.g., NIST AI RMF, ISO/IEC 31000/23894)</li>
                            <li>Build standardised AI risk assessment template</li>
                            <li>Conduct risk assessments for each AI system in BOM</li>
                            <li>Identify impacts to individuals, groups, systems, organisation, environment</li>
                            <li>Assess impact and likelihood of each risk</li>
                            <li>Classify and tier (low, medium, high) by risk, considering:
                            <ul>
                                <li><strong>Data privacy and sensitivity:</strong> data classification, including in aggregate and inferred</li>
                                <li><strong>Decision consequences:</strong> on individuals, groups, systems, environment, or company</li>
                                <li><strong>Regulatory and stakeholder impacts:</strong> legal, regulatory, and stakeholder requirements or concerns</li>
                                <li><strong>Model complexity:</strong> complexity of the AI model and its interpretability and susceptibility to drift</li>
                                <li><strong>Maintenance and remediation costs:</strong> resources required for ongoing support, updates, and issue resolution</li>
                                <li><strong>Safety and security vulnerabilities:</strong> potential for harm, security breaches, or system failures</li>
                                <li><strong>Objective and value alignment:</strong> alignment of AI system objectives with organisational values and goals</li>
                                <li><strong>Explainability and transparency:</strong> ability to explain AI decisions and maintain transparency for stakeholders</li>
                            </ul>
                            </li>
                            <li>Adversarial testing and threat modelling</li>
                            <li>Fairness and bias audits</li>
                            <li>Rank priorities using qualitative/quantitative analysis</li>
                            <li>Document results and update BOM</li>
                            <li>Mitigate risks with controls and safeguards</li>
                        </ul>
                    </li>
                    <li><strong>📈 Determine Maturity Level</strong>
                        <ul>
                            <li>Assess current state of AI risk management practices</li>
                            <li>Define target maturity levels</li>
                            <li>
                                <details>
                                    <summary>Compare maturity models (optional)</summary>
                                    <p>These models use different scales and purposes. Compare governance, data, people and operational practices against the model you select; maturity does not itself establish safety or compliance.</p>
                                    <ul>
                                        <li><a href="https://www.microsoft.com/en-us/research/publication/responsible-ai-maturity-model/" target="_blank" rel="noopener noreferrer">Microsoft responsible AI maturity model</a></li>
                                        <li><a href="https://www.ibm.com/downloads/documents/us-en/107a02e948c8f48d" target="_blank" rel="noopener noreferrer">IBM AI maturity resources</a></li>
                                        <li><a href="https://www.bcg.com/publications/2021/the-four-stages-of-responsible-ai-maturity" target="_blank" rel="noopener noreferrer">BCG responsible AI maturity stages</a></li>
                                        <li><a href="https://www.salesforceairesearch.com/static/ethics/EthicalAIMaturityModel.pdf" target="_blank" rel="noopener noreferrer">Salesforce ethical AI maturity model</a></li>
                                    </ul>
                                </details>
                            </li>
                            <li>Identify gaps and improvement areas</li>
                            <li>Develop a roadmap covering strategy, data, technology, people and governance.</li>
                            <li>Establish training for stakeholders; see NIST AI RMF for actors and roles.</li>
                        </ul>
                    </li>
                    <li><strong>🔄 Align Framework Across AI Lifecycle</strong>
                        <ul>
                            <li>Integrate risk management into AI development/deployment</li>
                            <li>Ensure stakeholder role clarity</li>
                            <li>Embed governance checkpoints in development lifecycle</li>
                            <li>Establish communication channels for reporting/escalation</li>
                            <li>Align risk management with business, cybersecurity, privacy processes</li>
                            <li>Continuously monitor/review framework effectiveness</li>
                            <li>Match approval workflow to risk tolerance</li>
                            <li>Keep interventions lightweight to avoid circumvention</li>
                        </ul>
                    </li>
                    <li><strong>🔍 Monitor, Update, and Improve</strong>
                        <ul>
                            <li>Objective, repeatable, scalable test, evaluation, verification, and validation (TEVV) processes are established</li>
                            <li>Metrics and measurement methodologies should adhere to scientific, legal, and ethical norms and be carried out in an open and transparent process</li>
                            <li>Track performance drift, adversarial threats, user abuse, embedded biases, emerging risks</li>
                            <li>Regularly review/update framework for AI landscape changes</li>
                            <li>Track KPIs: risk incidents, compliance scores, user feedback</li>
                            <li>Incorporate stakeholder feedback, lessons learned</li>
                            <li>Continuously assess and adjust controls</li>
                            <li>Leverage automation/AI tools for risk management</li>
                            <li>Build centralised dashboards for oversight</li>
                        </ul>
                    </li>
                </ol>

                <details>
                    <summary className="air-intro-summary">
                    📚 Cautionary examples and simulated research
                    </summary>                
                    <div className="air-intro-card-container">
                        <ul>
                            {assessmentGuidance.examples.map(({ label, detail, source, sourceLabel }) => (
                                <li key={label}><strong>{label}:</strong> {detail} <a href={source} target="_blank" rel="noopener noreferrer">{sourceLabel}</a>.</li>
                            ))}
                        </ul>
                        <p>For more reports, see the <a href="https://incidentdatabase.ai/" target="_blank" rel="noopener noreferrer">AI Incident Database</a>; verify reports against original sources.</p>
                    </div>
                </details>
                <h4>❓Questions to consider in selecting and deploying AI systems:</h4>
                <ul>
                    <li><strong>Strategy & Objectives</strong>
                        <ul>
                            <li>What are the specific use cases and objectives for the AI system?</li>
                            <li>Developing your own model, using a pre-trained model, leveraging a third-party offering, or using an embedded solution?</li>
                            <li>What is the cost of running the model? What is the ROI?</li>
                            <li>What are the long-term maintenance and support requirements for the AI system?</li>
                            <li>What are the potential exit strategies for the AI system?</li>
                        </ul>
                    </li>
                    <li><strong>Data & Quality</strong>
                        <ul>
                            <li>How to ensure the quality and reliability of training data?</li>
                            <li>How to handle user privacy and data security?</li>
                            <li>How to protect intellectual property and proprietary information?</li>
                        </ul>
                    </li>
                    <li><strong>Risk, Ethics & Compliance</strong>
                        <ul>
                            <li>What are the potential risks and ethical considerations?</li>
                            <li>How to ensure compliance with regulations and standards in AI development and deployment?</li>
                            <li>How to ensure the ethical use of AI and prevent misuse?</li>
                            <li>What are the implications of AI system decisions on individuals and society?</li>
                            <li>What is the tolerance for error in AI systems?</li>
                        </ul>
                    </li>
                    <li><strong>Fairness & Bias</strong>
                        <ul>
                            <li>What measures are in place to identify and mitigate bias and ensure fairness?</li>
                            <li>Types of bias to consider (systemic, computational and statistical, human-cognitive)</li>
                        </ul>
                    </li>
                    <li><strong>Transparency & Accountability</strong>
                        <ul>
                            <li>How to ensure transparency and accountability in AI systems?</li>
                            <li>What is the role of human oversight in AI decision-making?</li>
                            <li>What are the best practices for documenting AI systems and their decision-making processes?</li>
                        </ul>
                    </li>
                    <li><strong>Performance & Improvement</strong>
                        <ul>
                            <li>How to evaluate the performance and impact of AI systems and identify drift over time?</li>
                            <li>What are the mechanisms for feedback and continuous improvement in AI systems?</li>
                        </ul>
                    </li>
                    <li><strong>Stakeholders & Collaboration</strong>
                        <ul>
                            <li>What role do stakeholders play in the AI development and deployment process?</li>
                            <li>How to foster collaboration and communication among stakeholders?</li>
                            <li>How to increase staff AI literacy and awareness?</li>
                        </ul>
                    </li>
                </ul>
                <h4>🏷️ Interpreting risk levels</h4>
                <p>{assessmentGuidance.risk}</p>
                <p>{assessmentGuidance.unknown}</p>
                <ul>
                    {assessmentGuidance.riskLevels.map(([level, description]) => (
                        <li key={level}><strong>{level}:</strong> {description}</li>
                    ))}
                </ul>
            </div>
            <p><b>Disclaimer:</b> The information provided here is for general informational purposes only and will require adaptation for specific businesses and maturity capabilities and is not intended as legal advice. 
            Please consult with a qualified legal professional for specific legal advice tailored to your situation.</p>
            <hr />
            </details>
            <BackToTopButton onClick={scrollToTop} title="Back to top of page" />
        </>
    );
};

export default AIRiskIntro;