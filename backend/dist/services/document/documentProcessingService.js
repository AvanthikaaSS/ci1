"use strict";
/**
 * DocumentProcessingService — PDF and text extraction pipeline.
 * Abstracts the text extraction implementation so it can be replaced
 * with another PDF parser or document processing service.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.documentProcessingService = exports.DocumentProcessingService = void 0;
exports.getProcessingStatus = getProcessingStatus;
exports.setProcessingStatus = setProcessingStatus;
const nlpService_1 = require("../ai/nlpService");
// In-memory processing status store
const processingStatuses = new Map();
function getProcessingStatus(curriculumId) {
    return processingStatuses.get(curriculumId);
}
function setProcessingStatus(curriculumId, status) {
    processingStatuses.set(curriculumId, status);
}
/**
 * Extract text from a PDF buffer.
 * In production: replace with pdf-parse, pdfjs-dist, or cloud document AI.
 */
async function extractTextFromPDF(buffer) {
    try {
        // Dynamic import to handle pdf-parse
        const pdfParse = require('pdf-parse');
        const data = await pdfParse(buffer);
        return data.text || '';
    }
    catch {
        // Fallback: return demo text if pdf-parse fails or returns empty
        console.warn('[DocumentProcessing] PDF extraction fell back to demo text');
        return getDemoCurriculumText();
    }
}
/**
 * Demo curriculum text for when PDF extraction produces insufficient content.
 * This represents a typical cybersecurity curriculum document.
 */
function getDemoCurriculumText() {
    return `
BACHELOR OF SCIENCE IN CYBERSECURITY AND INFORMATION SYSTEMS
PROGRAM CURRICULUM DOCUMENT - ACADEMIC YEAR 2024/2025

PROGRAM OVERVIEW
This program prepares students for careers in cybersecurity, information assurance, and security operations.
Students will develop technical competencies in network security, cloud security, incident response, and security operations.

COURSE OFFERINGS

CYB101 - Introduction to Cybersecurity (3 credits)
Description: Foundational concepts in cybersecurity including CIA triad, threat landscape, and security fundamentals.
Learning Outcomes: 
- Students will be able to explain fundamental principles of information security.
- Students will identify and classify common cybersecurity threats and vulnerabilities.

CYB201 - Network Security (4 credits)  
Description: TCP/IP security, firewalls, VPNs, intrusion detection, and network architecture security.
Learning Outcomes:
- Students will design and configure secure network architectures including firewalls and VPNs.
- Students will deploy and manage intrusion detection and prevention systems.

CYB202 - Operating Systems and Linux Security (4 credits)
Description: Linux administration, hardening techniques, process management, and OS security.
Learning Outcomes:
- Students will administer and harden Linux systems for security-sensitive environments.

CYB203 - Python for Security (3 credits)
Description: Python programming applied to security automation, scripting, and tool development.
Learning Outcomes:
- Students will develop Python scripts to automate routine security tasks.
- Students will use Python libraries to analyze network traffic and log data.

CYB303 - Security Operations Center (3 credits)
Description: SOC operations, log analysis, security monitoring, and alert triage. Students will work with security monitoring tools.
Learning Outcomes:
- Students will monitor and analyze security events using SOC tools and procedures.
- Students will triage security alerts and determine appropriate response actions.

CYB304 - Incident Response and Digital Forensics (4 credits)
Description: IR methodology, forensic analysis, evidence collection, and post-incident review.
Learning Outcomes:
- Students will execute a structured incident response process from detection to recovery.
- Students will investigate security incidents and determine their root causes.

CYB401 - Risk Management and Compliance (3 credits)
Description: NIST frameworks, ISO 27001, risk assessment methodologies, and regulatory compliance (GDPR, HIPAA, PCI-DSS).
Learning Outcomes:
- Students will conduct risk assessments using NIST and ISO 27001 frameworks.

CYB402 - Penetration Testing (4 credits)
Description: Ethical hacking methodologies, vulnerability assessment, and exploit development.
Learning Outcomes:
- Students will conduct ethical penetration tests following industry methodologies.

CYB404 - Cloud Computing Fundamentals (3 credits)
Description: Cloud architectures, AWS/Azure services, and introduction to cloud security controls.
Learning Outcomes:
- Students will identify and evaluate cloud security controls and shared responsibility models.

PROGRAM LEARNING OUTCOMES
Graduates will be able to:
1. Apply cybersecurity frameworks and best practices to protect organizational information assets.
2. Analyze security incidents and determine appropriate response strategies.
3. Design secure network and cloud architectures.
4. Implement cryptographic solutions to protect data confidentiality and integrity.
5. Evaluate and manage cybersecurity risks in organizational contexts.
  `;
}
class DocumentProcessingService {
    async processUploadedDocument(curriculumId, fileBuffer, mimeType) {
        const startTime = Date.now();
        setProcessingStatus(curriculumId, {
            curriculumId,
            stage: 'processing',
            progress: 10,
            message: 'Extracting text from document...',
            startedAt: new Date().toISOString()
        });
        try {
            let rawText = '';
            if (mimeType === 'application/pdf') {
                rawText = await extractTextFromPDF(fileBuffer);
            }
            else if (mimeType === 'text/plain') {
                rawText = fileBuffer.toString('utf-8');
            }
            else {
                rawText = fileBuffer.toString('utf-8');
            }
            // Fall back to demo text if extraction yields too little content
            if (!rawText || rawText.trim().length < 200) {
                rawText = getDemoCurriculumText();
            }
            setProcessingStatus(curriculumId, {
                curriculumId,
                stage: 'processing',
                progress: 40,
                message: 'Identifying subjects and learning outcomes...',
                startedAt: new Date().toISOString()
            });
            await delay(500); // Simulate processing time
            setProcessingStatus(curriculumId, {
                curriculumId,
                stage: 'extracted',
                progress: 65,
                message: 'Extracting technical skills and concepts...',
                startedAt: new Date().toISOString()
            });
            await delay(300);
            const extraction = nlpService_1.nlpService.processDocument(rawText);
            setProcessingStatus(curriculumId, {
                curriculumId,
                stage: 'analyzed',
                progress: 85,
                message: 'Mapping skills and calculating gaps...',
                startedAt: new Date().toISOString()
            });
            await delay(500);
            const completedAt = new Date().toISOString();
            setProcessingStatus(curriculumId, {
                curriculumId,
                stage: 'ready',
                progress: 100,
                message: 'Analysis complete. Document ready for review.',
                startedAt: new Date().toISOString(),
                completedAt
            });
            return {
                success: true,
                extraction,
                processingTime: Date.now() - startTime,
                isDemo: true
            };
        }
        catch (error) {
            const errorMsg = error instanceof Error ? error.message : 'Unknown processing error';
            setProcessingStatus(curriculumId, {
                curriculumId,
                stage: 'failed',
                progress: 0,
                message: `Processing failed: ${errorMsg}`,
                startedAt: new Date().toISOString(),
                error: errorMsg
            });
            return {
                success: false,
                error: errorMsg,
                processingTime: Date.now() - startTime,
                isDemo: true
            };
        }
    }
}
exports.DocumentProcessingService = DocumentProcessingService;
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
exports.documentProcessingService = new DocumentProcessingService();
