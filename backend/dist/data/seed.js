"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.simulations = exports.vocabularyDrift = exports.coverageQualities = exports.auditEvents = exports.reviewDecisions = exports.findings = exports.skillMappings = exports.evidenceConflicts = exports.evidenceRecords = exports.industryReports = exports.jobDescriptions = exports.industrySources = exports.capabilities = exports.skillDependencies = exports.jobRoles = exports.skillAliases = exports.learningOutcomes = exports.courses = exports.skills = exports.curricula = exports.institutions = exports.users = void 0;
// ============================================================
// USERS
// ============================================================
exports.users = [
    { id: 'u1', name: 'Dr. Sarah Chen', email: 'sarah.chen@apextech.edu', role: 'admin', institution: 'inst1', createdAt: '2025-01-15T08:00:00Z' },
    { id: 'u2', name: 'Prof. James Okafor', email: 'j.okafor@apextech.edu', role: 'reviewer', institution: 'inst1', createdAt: '2025-02-01T08:00:00Z' },
    { id: 'u3', name: 'Dr. Priya Sharma', email: 'p.sharma@meridian.edu', role: 'analyst', institution: 'inst2', createdAt: '2025-03-10T08:00:00Z' },
    { id: 'u4', name: 'Michael Torres', email: 'm.torres@northstar.edu', role: 'viewer', institution: 'inst3', createdAt: '2025-04-05T08:00:00Z' },
];
// ============================================================
// INSTITUTIONS
// ============================================================
exports.institutions = [
    { id: 'inst1', name: 'Apex Tech University', type: 'university', country: 'USA', department: 'School of Computing & Security', createdAt: '2020-01-01T00:00:00Z' },
    { id: 'inst2', name: 'Meridian Institute of Technology', type: 'institute', country: 'UK', department: 'Department of Information Systems', createdAt: '2020-01-01T00:00:00Z' },
    { id: 'inst3', name: 'NorthStar College', type: 'college', country: 'Canada', department: 'IT & Cybersecurity Division', createdAt: '2020-01-01T00:00:00Z' },
    { id: 'inst4', name: 'CyberEdge Academy', type: 'academy', country: 'Singapore', department: 'Advanced Security Studies', createdAt: '2021-06-01T00:00:00Z' },
];
// ============================================================
// CURRICULA
// ============================================================
exports.curricula = [
    {
        id: 'cur1',
        institutionId: 'inst1',
        name: 'Bachelor of Science in Cybersecurity & Information Systems',
        version: '2024.1',
        year: 2024,
        program: 'Cybersecurity',
        degree: 'Bachelor of Science',
        totalCredits: 120,
        status: 'ready',
        uploadedAt: '2026-01-15T09:00:00Z',
        analyzedAt: '2026-01-15T09:45:00Z',
        notes: 'DEMO DATA - Seed curriculum for demonstration purposes',
        extractedText: 'This program prepares students for careers in cybersecurity, information assurance, and security operations...'
    }
];
// ============================================================
// SKILLS (25 core skills)
// ============================================================
exports.skills = [
    {
        id: 'sk1', name: 'Python', normalizedName: 'python', category: 'technical',
        domain: 'Programming', description: 'Python programming language for automation, scripting, and data analysis',
        aliases: ['Python 3', 'Python scripting', 'Python automation'],
        source: 'both', explicit: true, inferred: false, confidence: 0.98,
        industryDemand: 91, curriculumCoverage: 72, gapScore: 19,
        trend: 'growing', halfLife: 'stable', halfLifeYears: 8,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk2', name: 'Linux', normalizedName: 'linux', category: 'technical',
        domain: 'Operating Systems', description: 'Linux operating system administration, command line, and security hardening',
        aliases: ['Linux administration', 'Unix', 'Bash', 'Shell scripting'],
        source: 'both', explicit: true, inferred: false, confidence: 0.97,
        industryDemand: 88, curriculumCoverage: 65, gapScore: 23,
        trend: 'stable', halfLife: 'very-stable', halfLifeYears: 12,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk3', name: 'SIEM', normalizedName: 'siem', category: 'tool',
        domain: 'Security Operations', description: 'Security Information and Event Management - log aggregation, correlation, and alerting',
        aliases: ['Security Information and Event Management', 'SIEM monitoring', 'log management', 'Splunk', 'QRadar'],
        source: 'both', explicit: false, inferred: true,
        inferredFrom: 'Security Operations course mentions "log analysis and security monitoring"',
        confidence: 0.74,
        industryDemand: 82, curriculumCoverage: 8, gapScore: 74,
        trend: 'growing', halfLife: 'stable', halfLifeYears: 6,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk4', name: 'Cloud Security', normalizedName: 'cloud-security', category: 'concept',
        domain: 'Cloud Computing', description: 'Security controls, compliance, and architecture for cloud environments (AWS, Azure, GCP)',
        aliases: ['Cloud security architecture', 'AWS security', 'Azure security', 'GCP security', 'cloud compliance'],
        source: 'both', explicit: true, inferred: false, confidence: 0.89,
        industryDemand: 86, curriculumCoverage: 22, gapScore: 64,
        trend: 'growing', halfLife: 'moderate', halfLifeYears: 4,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk5', name: 'Docker', normalizedName: 'docker', category: 'tool',
        domain: 'DevOps', description: 'Container platform for application deployment and isolation',
        aliases: ['containerization', 'container security', 'Docker security'],
        source: 'industry', explicit: true, inferred: false, confidence: 0.93,
        industryDemand: 78, curriculumCoverage: 12, gapScore: 66,
        trend: 'stable', halfLife: 'moderate', halfLifeYears: 5,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk6', name: 'Kubernetes', normalizedName: 'kubernetes', category: 'tool',
        domain: 'DevOps', description: 'Container orchestration platform for large-scale deployment',
        aliases: ['K8s', 'container orchestration'],
        source: 'industry', explicit: true, inferred: false, confidence: 0.91,
        industryDemand: 72, curriculumCoverage: 5, gapScore: 67,
        trend: 'growing', halfLife: 'moderate', halfLifeYears: 4,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk7', name: 'DevSecOps', normalizedName: 'devsecops', category: 'methodology',
        domain: 'Security Engineering', description: 'Integration of security practices into DevOps pipelines and CI/CD workflows',
        aliases: ['DevOps security', 'secure DevOps', 'CI/CD security', 'shift-left security'],
        source: 'industry', explicit: false, inferred: true,
        inferredFrom: 'No explicit course found; partially covered in security engineering and software development courses',
        confidence: 0.61,
        industryDemand: 79, curriculumCoverage: 10, gapScore: 69,
        trend: 'growing', halfLife: 'moderate', halfLifeYears: 5,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk8', name: 'Threat Detection', normalizedName: 'threat-detection', category: 'concept',
        domain: 'Security Operations', description: 'Identifying malicious activity through behavioral analysis, signatures, and anomaly detection',
        aliases: ['threat hunting', 'anomaly detection', 'security monitoring', 'intrusion detection'],
        source: 'both', explicit: true, inferred: false, confidence: 0.85,
        industryDemand: 84, curriculumCoverage: 35, gapScore: 49,
        trend: 'growing', halfLife: 'stable', halfLifeYears: 6,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk9', name: 'Incident Response', normalizedName: 'incident-response', category: 'methodology',
        domain: 'Security Operations', description: 'Structured process for detecting, containing, eradicating, and recovering from security incidents',
        aliases: ['IR', 'digital forensics and IR', 'DFIR', 'breach response'],
        source: 'both', explicit: true, inferred: false, confidence: 0.92,
        industryDemand: 83, curriculumCoverage: 40, gapScore: 43,
        trend: 'stable', halfLife: 'stable', halfLifeYears: 7,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk10', name: 'IAM', normalizedName: 'iam', category: 'concept',
        domain: 'Identity & Access', description: 'Identity and Access Management - authentication, authorization, and privilege management',
        aliases: ['Identity and Access Management', 'access control', 'authentication', 'authorization', 'PAM', 'privileged access'],
        source: 'both', explicit: true, inferred: false, confidence: 0.87,
        industryDemand: 77, curriculumCoverage: 45, gapScore: 32,
        trend: 'growing', halfLife: 'stable', halfLifeYears: 6,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk11', name: 'Zero Trust', normalizedName: 'zero-trust', category: 'concept',
        domain: 'Security Architecture', description: 'Security model that requires strict identity verification for every person and device',
        aliases: ['Zero Trust Architecture', 'ZTA', 'never trust always verify'],
        source: 'industry', explicit: false, inferred: true,
        inferredFrom: 'Modern IAM and network security courses partially address zero trust principles',
        confidence: 0.68,
        industryDemand: 74, curriculumCoverage: 15, gapScore: 59,
        trend: 'growing', halfLife: 'moderate', halfLifeYears: 5,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk12', name: 'Cryptography', normalizedName: 'cryptography', category: 'concept',
        domain: 'Security Fundamentals', description: 'Encryption algorithms, PKI, digital signatures, and key management',
        aliases: ['encryption', 'PKI', 'public key infrastructure', 'cryptographic protocols', 'TLS/SSL'],
        source: 'both', explicit: true, inferred: false, confidence: 0.96,
        industryDemand: 68, curriculumCoverage: 78, gapScore: -10,
        trend: 'stable', halfLife: 'very-stable', halfLifeYears: 10,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk13', name: 'Web Security', normalizedName: 'web-security', category: 'concept',
        domain: 'Application Security', description: 'OWASP Top 10, XSS, SQL injection, CSRF, web application penetration testing',
        aliases: ['application security', 'OWASP', 'web application security', 'AppSec'],
        source: 'both', explicit: true, inferred: false, confidence: 0.91,
        industryDemand: 80, curriculumCoverage: 55, gapScore: 25,
        trend: 'stable', halfLife: 'stable', halfLifeYears: 7,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk14', name: 'SQL', normalizedName: 'sql', category: 'technical',
        domain: 'Database', description: 'Structured Query Language for database querying, management, and security',
        aliases: ['database', 'database management', 'MySQL', 'PostgreSQL', 'SQL Server'],
        source: 'both', explicit: true, inferred: false, confidence: 0.94,
        industryDemand: 65, curriculumCoverage: 70, gapScore: -5,
        trend: 'stable', halfLife: 'very-stable', halfLifeYears: 15,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk15', name: 'Networking', normalizedName: 'networking', category: 'concept',
        domain: 'Network Security', description: 'TCP/IP, routing, switching, firewalls, VPNs, and network security fundamentals',
        aliases: ['network security', 'TCP/IP', 'network fundamentals', 'firewall', 'VPN'],
        source: 'both', explicit: true, inferred: false, confidence: 0.97,
        industryDemand: 76, curriculumCoverage: 80, gapScore: -4,
        trend: 'stable', halfLife: 'very-stable', halfLifeYears: 12,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk16', name: 'Penetration Testing', normalizedName: 'penetration-testing', category: 'methodology',
        domain: 'Offensive Security', description: 'Ethical hacking, vulnerability assessment, and exploit development',
        aliases: ['pen testing', 'ethical hacking', 'red teaming', 'vulnerability assessment'],
        source: 'both', explicit: true, inferred: false, confidence: 0.88,
        industryDemand: 75, curriculumCoverage: 48, gapScore: 27,
        trend: 'stable', halfLife: 'stable', halfLifeYears: 7,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk17', name: 'Risk Management', normalizedName: 'risk-management', category: 'methodology',
        domain: 'Governance', description: 'Cybersecurity risk frameworks (NIST, ISO 27001), risk assessment, and treatment',
        aliases: ['GRC', 'governance risk compliance', 'risk assessment', 'NIST framework', 'ISO 27001'],
        source: 'both', explicit: true, inferred: false, confidence: 0.90,
        industryDemand: 71, curriculumCoverage: 62, gapScore: 9,
        trend: 'stable', halfLife: 'stable', halfLifeYears: 8,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk18', name: 'Security Automation', normalizedName: 'security-automation', category: 'methodology',
        domain: 'Security Engineering', description: 'SOAR, scripted threat response, automated security workflows',
        aliases: ['SOAR', 'security orchestration', 'automated response', 'security scripting'],
        source: 'industry', explicit: false, inferred: true,
        inferredFrom: 'Python and security operations courses partially enable automation but no dedicated course exists',
        confidence: 0.65,
        industryDemand: 77, curriculumCoverage: 18, gapScore: 59,
        trend: 'growing', halfLife: 'moderate', halfLifeYears: 4,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk19', name: 'Digital Forensics', normalizedName: 'digital-forensics', category: 'methodology',
        domain: 'Forensics', description: 'Disk forensics, memory analysis, artifact collection and chain of custody',
        aliases: ['DFIR', 'forensic analysis', 'memory forensics', 'disk forensics'],
        source: 'both', explicit: true, inferred: false, confidence: 0.86,
        industryDemand: 66, curriculumCoverage: 52, gapScore: 14,
        trend: 'stable', halfLife: 'stable', halfLifeYears: 7,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk20', name: 'Malware Analysis', normalizedName: 'malware-analysis', category: 'technical',
        domain: 'Forensics', description: 'Static and dynamic malware analysis, reverse engineering, sandbox analysis',
        aliases: ['reverse engineering', 'static analysis', 'dynamic analysis', 'threat analysis'],
        source: 'both', explicit: true, inferred: false, confidence: 0.82,
        industryDemand: 69, curriculumCoverage: 38, gapScore: 31,
        trend: 'stable', halfLife: 'stable', halfLifeYears: 6,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk21', name: 'Compliance & Regulation', normalizedName: 'compliance-regulation', category: 'concept',
        domain: 'Governance', description: 'GDPR, HIPAA, PCI-DSS, SOC 2, and other regulatory compliance frameworks',
        aliases: ['GDPR', 'HIPAA', 'PCI-DSS', 'regulatory compliance', 'SOC 2'],
        source: 'both', explicit: true, inferred: false, confidence: 0.85,
        industryDemand: 70, curriculumCoverage: 58, gapScore: 12,
        trend: 'growing', halfLife: 'stable', halfLifeYears: 5,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk22', name: 'Threat Intelligence', normalizedName: 'threat-intelligence', category: 'concept',
        domain: 'Security Operations', description: 'CTI platforms, threat actor profiling, IOC analysis, and threat feeds',
        aliases: ['CTI', 'cyber threat intelligence', 'IOC', 'threat feeds', 'MITRE ATT&CK'],
        source: 'industry', explicit: false, inferred: true,
        inferredFrom: 'Threat detection and security operations courses partially address threat intelligence concepts',
        confidence: 0.70,
        industryDemand: 73, curriculumCoverage: 20, gapScore: 53,
        trend: 'growing', halfLife: 'moderate', halfLifeYears: 4,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk23', name: 'Root Cause Analysis', normalizedName: 'root-cause-analysis', category: 'methodology',
        domain: 'Security Operations', description: 'Systematic investigation to determine the fundamental cause of a security incident',
        aliases: ['RCA', 'post-incident analysis', '5-whys', 'fault tree analysis'],
        source: 'curriculum', explicit: false, inferred: true,
        inferredFrom: '"Investigate security incidents and determine their root causes" - implied by learning outcome',
        confidence: 0.71,
        industryDemand: 62, curriculumCoverage: 30, gapScore: 32,
        trend: 'stable', halfLife: 'stable', halfLifeYears: 8,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk24', name: 'SASE', normalizedName: 'sase', category: 'concept',
        domain: 'Network Security', description: 'Secure Access Service Edge - converged cloud-native security and networking',
        aliases: ['Secure Access Service Edge', 'SD-WAN security', 'cloud-native networking'],
        source: 'industry', explicit: false, inferred: true,
        inferredFrom: 'Emerging technology referenced in recent industry reports; not present in curriculum',
        confidence: 0.58,
        industryDemand: 61, curriculumCoverage: 2, gapScore: 59,
        trend: 'growing', halfLife: 'volatile', halfLifeYears: 3,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk25', name: 'Vulnerability Management', normalizedName: 'vulnerability-management', category: 'methodology',
        domain: 'Security Operations', description: 'Continuous identification, classification, prioritization, and remediation of vulnerabilities',
        aliases: ['vuln management', 'CVE analysis', 'patch management', 'vulnerability scanning'],
        source: 'both', explicit: true, inferred: false, confidence: 0.91,
        industryDemand: 81, curriculumCoverage: 50, gapScore: 31,
        trend: 'stable', halfLife: 'stable', halfLifeYears: 7,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    // Legacy skills (for obsolescence detection)
    {
        id: 'sk26', name: 'COBOL Programming', normalizedName: 'cobol', category: 'technical',
        domain: 'Legacy Systems', description: 'Legacy mainframe programming language',
        aliases: ['COBOL', 'mainframe programming'],
        source: 'curriculum', explicit: true, inferred: false, confidence: 0.95,
        industryDemand: 12, curriculumCoverage: 45, gapScore: -33,
        trend: 'declining', halfLife: 'volatile', halfLifeYears: 2,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
    {
        id: 'sk27', name: 'Network Packet Analysis', normalizedName: 'packet-analysis', category: 'technical',
        domain: 'Network Security', description: 'Deep packet inspection and protocol analysis using tools like Wireshark',
        aliases: ['Wireshark', 'packet capture', 'pcap analysis', 'DPI'],
        source: 'both', explicit: true, inferred: false, confidence: 0.89,
        industryDemand: 60, curriculumCoverage: 65, gapScore: -5,
        trend: 'stable', halfLife: 'stable', halfLifeYears: 8,
        lastUpdated: '2026-01-15T09:00:00Z'
    },
];
// ============================================================
// COURSES
// ============================================================
exports.courses = [
    {
        id: 'co1', curriculumId: 'cur1', name: 'Introduction to Cybersecurity', code: 'CYB101',
        description: 'Foundational concepts in cybersecurity including CIA triad, threat landscape, and security fundamentals.',
        credits: 3, semester: 1, year: 1, type: 'core',
        learningOutcomeIds: ['lo1', 'lo2'],
        skillIds: ['sk15', 'sk17', 'sk12'],
        practicalPercent: 20, theoryPercent: 80
    },
    {
        id: 'co2', curriculumId: 'cur1', name: 'Network Security', code: 'CYB201',
        description: 'TCP/IP security, firewalls, VPNs, intrusion detection, and network architecture.',
        credits: 4, semester: 2, year: 1, type: 'core',
        learningOutcomeIds: ['lo3', 'lo4'],
        skillIds: ['sk15', 'sk8', 'sk25'],
        practicalPercent: 35, theoryPercent: 65
    },
    {
        id: 'co3', curriculumId: 'cur1', name: 'Operating Systems & Linux Security', code: 'CYB202',
        description: 'Linux administration, hardening techniques, process management, and OS security.',
        credits: 4, semester: 2, year: 1, type: 'core',
        learningOutcomeIds: ['lo5'],
        skillIds: ['sk2'],
        practicalPercent: 55, theoryPercent: 45
    },
    {
        id: 'co4', curriculumId: 'cur1', name: 'Python for Security', code: 'CYB203',
        description: 'Python programming applied to security automation, scripting, and tool development.',
        credits: 3, semester: 3, year: 2, type: 'core',
        learningOutcomeIds: ['lo6', 'lo7'],
        skillIds: ['sk1', 'sk18'],
        practicalPercent: 70, theoryPercent: 30
    },
    {
        id: 'co5', curriculumId: 'cur1', name: 'Database Security', code: 'CYB204',
        description: 'Relational databases, SQL, injection attacks, and database access controls.',
        credits: 3, semester: 3, year: 2, type: 'core',
        learningOutcomeIds: ['lo8'],
        skillIds: ['sk14', 'sk13'],
        practicalPercent: 40, theoryPercent: 60
    },
    {
        id: 'co6', curriculumId: 'cur1', name: 'Cryptography & PKI', code: 'CYB301',
        description: 'Symmetric and asymmetric encryption, digital signatures, PKI, and TLS.',
        credits: 3, semester: 4, year: 2, type: 'core',
        learningOutcomeIds: ['lo9'],
        skillIds: ['sk12'],
        practicalPercent: 25, theoryPercent: 75
    },
    {
        id: 'co7', curriculumId: 'cur1', name: 'Web Application Security', code: 'CYB302',
        description: 'OWASP Top 10, web application penetration testing, secure coding practices.',
        credits: 3, semester: 4, year: 2, type: 'core',
        learningOutcomeIds: ['lo10', 'lo11'],
        skillIds: ['sk13', 'sk16'],
        practicalPercent: 60, theoryPercent: 40
    },
    {
        id: 'co8', curriculumId: 'cur1', name: 'Security Operations Center', code: 'CYB303',
        description: 'SOC operations, log analysis, security monitoring, and alert triage.',
        credits: 3, semester: 5, year: 3, type: 'core',
        learningOutcomeIds: ['lo12', 'lo13'],
        skillIds: ['sk3', 'sk8', 'sk22'],
        practicalPercent: 45, theoryPercent: 55
    },
    {
        id: 'co9', curriculumId: 'cur1', name: 'Incident Response & Digital Forensics', code: 'CYB304',
        description: 'IR methodology, forensic analysis, evidence collection, and post-incident review.',
        credits: 4, semester: 5, year: 3, type: 'core',
        learningOutcomeIds: ['lo14', 'lo15'],
        skillIds: ['sk9', 'sk19', 'sk23'],
        practicalPercent: 50, theoryPercent: 50
    },
    {
        id: 'co10', curriculumId: 'cur1', name: 'Identity & Access Management', code: 'CYB305',
        description: 'Authentication systems, SSO, OAuth, LDAP, and privileged access management.',
        credits: 3, semester: 5, year: 3, type: 'core',
        learningOutcomeIds: ['lo16'],
        skillIds: ['sk10', 'sk11'],
        practicalPercent: 35, theoryPercent: 65
    },
    {
        id: 'co11', curriculumId: 'cur1', name: 'Risk Management & Compliance', code: 'CYB401',
        description: 'NIST frameworks, ISO 27001, risk assessment methodologies, and regulatory compliance.',
        credits: 3, semester: 6, year: 3, type: 'core',
        learningOutcomeIds: ['lo17'],
        skillIds: ['sk17', 'sk21'],
        practicalPercent: 15, theoryPercent: 85
    },
    {
        id: 'co12', curriculumId: 'cur1', name: 'Penetration Testing', code: 'CYB402',
        description: 'Ethical hacking methodologies, vulnerability assessment, and exploit development.',
        credits: 4, semester: 6, year: 3, type: 'core',
        learningOutcomeIds: ['lo18', 'lo19'],
        skillIds: ['sk16', 'sk13', 'sk25'],
        practicalPercent: 75, theoryPercent: 25
    },
    {
        id: 'co13', curriculumId: 'cur1', name: 'Malware Analysis', code: 'CYB403',
        description: 'Static and dynamic analysis, sandboxing, and reverse engineering malicious code.',
        credits: 3, semester: 7, year: 4, type: 'elective',
        learningOutcomeIds: ['lo20'],
        skillIds: ['sk20', 'sk19'],
        practicalPercent: 65, theoryPercent: 35
    },
    {
        id: 'co14', curriculumId: 'cur1', name: 'Cloud Computing Fundamentals', code: 'CYB404',
        description: 'Cloud architectures, AWS/Azure services, and introduction to cloud security.',
        credits: 3, semester: 7, year: 4, type: 'elective',
        learningOutcomeIds: ['lo21'],
        skillIds: ['sk4', 'sk5'],
        practicalPercent: 40, theoryPercent: 60
    },
    {
        id: 'co15', curriculumId: 'cur1', name: 'Legacy Systems Security', code: 'CYB110',
        description: 'Security considerations for COBOL-based mainframe systems and legacy infrastructure.',
        credits: 2, semester: 1, year: 1, type: 'elective',
        learningOutcomeIds: [],
        skillIds: ['sk26'],
        practicalPercent: 30, theoryPercent: 70
    },
];
// ============================================================
// LEARNING OUTCOMES
// ============================================================
exports.learningOutcomes = [
    { id: 'lo1', courseId: 'co1', text: 'Students will be able to explain the fundamental principles of information security.', normalizedText: 'explain information security fundamentals', level: 'understand', associatedSkillIds: ['sk17', 'sk15'], conceptIds: ['CIA triad', 'threat landscape'] },
    { id: 'lo2', courseId: 'co1', text: 'Students will identify and classify common cybersecurity threats and vulnerabilities.', normalizedText: 'identify classify cybersecurity threats vulnerabilities', level: 'analyze', associatedSkillIds: ['sk8', 'sk25'], conceptIds: ['threat classification', 'vulnerability taxonomy'] },
    { id: 'lo3', courseId: 'co2', text: 'Students will design and configure secure network architectures including firewalls and VPNs.', normalizedText: 'design configure secure network architectures', level: 'apply', associatedSkillIds: ['sk15', 'sk10'], conceptIds: ['network design', 'firewall configuration', 'VPN'] },
    { id: 'lo4', courseId: 'co2', text: 'Students will deploy and manage intrusion detection and prevention systems.', normalizedText: 'deploy manage intrusion detection prevention systems', level: 'apply', associatedSkillIds: ['sk8', 'sk3'], conceptIds: ['IDS', 'IPS', 'network monitoring'] },
    { id: 'lo5', courseId: 'co3', text: 'Students will administer and harden Linux systems for security-sensitive environments.', normalizedText: 'administer harden linux systems', level: 'apply', associatedSkillIds: ['sk2'], conceptIds: ['system hardening', 'Linux administration'] },
    { id: 'lo6', courseId: 'co4', text: 'Students will develop Python scripts to automate routine security tasks.', normalizedText: 'develop python scripts automate security tasks', level: 'create', associatedSkillIds: ['sk1', 'sk18'], conceptIds: ['scripting', 'automation', 'security tooling'] },
    { id: 'lo7', courseId: 'co4', text: 'Students will use Python libraries to analyze network traffic and log data.', normalizedText: 'use python analyze network traffic log data', level: 'apply', associatedSkillIds: ['sk1', 'sk3'], conceptIds: ['log analysis', 'network analysis', 'data processing'] },
    { id: 'lo8', courseId: 'co5', text: 'Students will identify and mitigate SQL injection and database attack vectors.', normalizedText: 'identify mitigate sql injection database attacks', level: 'apply', associatedSkillIds: ['sk14', 'sk13'], conceptIds: ['SQL injection', 'database security'] },
    { id: 'lo9', courseId: 'co6', text: 'Students will implement cryptographic algorithms and manage public key infrastructure.', normalizedText: 'implement cryptographic algorithms manage PKI', level: 'apply', associatedSkillIds: ['sk12'], conceptIds: ['encryption', 'PKI', 'digital certificates'] },
    { id: 'lo10', courseId: 'co7', text: 'Students will apply security tools to investigate web application vulnerabilities.', normalizedText: 'apply security tools investigate web vulnerabilities', level: 'apply', associatedSkillIds: ['sk13', 'sk16'], conceptIds: ['OWASP', 'web testing', 'vulnerability assessment'] },
    { id: 'lo11', courseId: 'co7', text: 'Students will implement secure coding practices to prevent common web vulnerabilities.', normalizedText: 'implement secure coding practices prevent web vulnerabilities', level: 'create', associatedSkillIds: ['sk13'], conceptIds: ['secure development', 'SDLC', 'code review'] },
    { id: 'lo12', courseId: 'co8', text: 'Students will monitor and analyze security events using SOC tools and procedures.', normalizedText: 'monitor analyze security events soc tools procedures', level: 'analyze', associatedSkillIds: ['sk3', 'sk8'], conceptIds: ['security monitoring', 'event correlation', 'SOC operations'] },
    { id: 'lo13', courseId: 'co8', text: 'Students will triage security alerts and determine appropriate response actions.', normalizedText: 'triage security alerts determine response actions', level: 'evaluate', associatedSkillIds: ['sk8', 'sk9'], conceptIds: ['alert triage', 'response prioritization'] },
    { id: 'lo14', courseId: 'co9', text: 'Students will execute a structured incident response process from detection to recovery.', normalizedText: 'execute structured incident response detection recovery', level: 'apply', associatedSkillIds: ['sk9', 'sk23'], conceptIds: ['IR lifecycle', 'containment', 'eradication', 'recovery'] },
    { id: 'lo15', courseId: 'co9', text: 'Students will investigate security incidents and determine their root causes.', normalizedText: 'investigate security incidents determine root causes', level: 'analyze', associatedSkillIds: ['sk19', 'sk23'], conceptIds: ['forensic investigation', 'root cause analysis', 'evidence collection'] },
    { id: 'lo16', courseId: 'co10', text: 'Students will implement identity and access management systems for enterprise environments.', normalizedText: 'implement identity access management enterprise', level: 'apply', associatedSkillIds: ['sk10', 'sk11'], conceptIds: ['IAM systems', 'SSO', 'MFA', 'RBAC'] },
    { id: 'lo17', courseId: 'co11', text: 'Students will conduct risk assessments using NIST and ISO 27001 frameworks.', normalizedText: 'conduct risk assessments nist iso frameworks', level: 'analyze', associatedSkillIds: ['sk17', 'sk21'], conceptIds: ['risk assessment', 'NIST CSF', 'ISO 27001'] },
    { id: 'lo18', courseId: 'co12', text: 'Students will conduct ethical penetration tests following industry methodologies.', normalizedText: 'conduct ethical penetration tests industry methodologies', level: 'apply', associatedSkillIds: ['sk16', 'sk25'], conceptIds: ['pen testing', 'PTES', 'OWASP testing guide'] },
    { id: 'lo19', courseId: 'co12', text: 'Students will document and report penetration testing findings professionally.', normalizedText: 'document report penetration testing findings', level: 'create', associatedSkillIds: ['sk16'], conceptIds: ['technical writing', 'vulnerability reporting', 'remediation'] },
    { id: 'lo20', courseId: 'co13', text: 'Students will perform static and dynamic analysis of malware samples.', normalizedText: 'perform static dynamic analysis malware samples', level: 'analyze', associatedSkillIds: ['sk20', 'sk19'], conceptIds: ['malware analysis', 'reverse engineering', 'sandbox analysis'] },
    { id: 'lo21', courseId: 'co14', text: 'Students will identify and evaluate cloud security controls and shared responsibility models.', normalizedText: 'identify evaluate cloud security controls', level: 'evaluate', associatedSkillIds: ['sk4', 'sk5'], conceptIds: ['cloud security', 'shared responsibility', 'cloud controls'] },
];
// ============================================================
// SKILL ALIASES
// ============================================================
exports.skillAliases = [
    { id: 'sa1', skillId: 'sk3', alias: 'Security Information and Event Management', relationship: 'abbreviation', confidence: 1.0 },
    { id: 'sa2', skillId: 'sk3', alias: 'Splunk', relationship: 'variant', confidence: 0.85 },
    { id: 'sa3', skillId: 'sk3', alias: 'QRadar', relationship: 'variant', confidence: 0.83 },
    { id: 'sa4', skillId: 'sk10', alias: 'Identity and Access Management', relationship: 'abbreviation', confidence: 1.0 },
    { id: 'sa5', skillId: 'sk9', alias: 'DFIR', relationship: 'abbreviation', confidence: 0.90 },
    { id: 'sa6', skillId: 'sk7', alias: 'shift-left security', relationship: 'newer-term', confidence: 0.75 },
    { id: 'sa7', skillId: 'sk15', alias: 'Network Security', relationship: 'synonym', confidence: 0.88 },
    { id: 'sa8', skillId: 'sk24', alias: 'Zero Trust Network Access', relationship: 'variant', confidence: 0.72 },
];
// ============================================================
// JOB ROLES
// ============================================================
exports.jobRoles = [
    { id: 'jr1', title: 'SOC Analyst', domain: 'Security Operations', requiredSkillIds: ['sk3', 'sk8', 'sk9', 'sk15', 'sk22'], niceToHaveSkillIds: ['sk1', 'sk2', 'sk19', 'sk18'], seniorityLevel: 'entry', demandScore: 91 },
    { id: 'jr2', title: 'Security Engineer', domain: 'Security Engineering', requiredSkillIds: ['sk1', 'sk2', 'sk15', 'sk13', 'sk10', 'sk25'], niceToHaveSkillIds: ['sk4', 'sk7', 'sk17'], seniorityLevel: 'mid', demandScore: 85 },
    { id: 'jr3', title: 'Cloud Security Engineer', domain: 'Cloud Security', requiredSkillIds: ['sk4', 'sk5', 'sk6', 'sk10', 'sk11', 'sk2'], niceToHaveSkillIds: ['sk7', 'sk1', 'sk17'], seniorityLevel: 'mid', demandScore: 87 },
    { id: 'jr4', title: 'DevSecOps Engineer', domain: 'DevSecOps', requiredSkillIds: ['sk7', 'sk5', 'sk6', 'sk1', 'sk2', 'sk18'], niceToHaveSkillIds: ['sk4', 'sk25', 'sk13'], seniorityLevel: 'mid', demandScore: 82 },
    { id: 'jr5', title: 'Cybersecurity Analyst', domain: 'Cybersecurity', requiredSkillIds: ['sk8', 'sk9', 'sk17', 'sk21', 'sk25', 'sk22'], niceToHaveSkillIds: ['sk3', 'sk15', 'sk16'], seniorityLevel: 'entry', demandScore: 88 },
    { id: 'jr6', title: 'Penetration Tester', domain: 'Offensive Security', requiredSkillIds: ['sk16', 'sk13', 'sk15', 'sk1', 'sk2', 'sk25'], niceToHaveSkillIds: ['sk20', 'sk19'], seniorityLevel: 'mid', demandScore: 78 },
    { id: 'jr7', title: 'Incident Response Analyst', domain: 'Forensics', requiredSkillIds: ['sk9', 'sk19', 'sk23', 'sk8', 'sk3'], niceToHaveSkillIds: ['sk20', 'sk22', 'sk1'], seniorityLevel: 'mid', demandScore: 80 },
    { id: 'jr8', title: 'Threat Intelligence Analyst', domain: 'Threat Intelligence', requiredSkillIds: ['sk22', 'sk8', 'sk9', 'sk15', 'sk25'], niceToHaveSkillIds: ['sk1', 'sk19', 'sk20'], seniorityLevel: 'mid', demandScore: 76 },
];
// ============================================================
// SKILL DEPENDENCIES
// ============================================================
exports.skillDependencies = [
    { id: 'sd1', prerequisiteSkillId: 'sk15', dependentSkillId: 'sk3', dependencyType: 'prerequisite', strength: 'strong', description: 'SIEM requires understanding of network protocols and traffic' },
    { id: 'sd2', prerequisiteSkillId: 'sk15', dependentSkillId: 'sk8', dependencyType: 'prerequisite', strength: 'strong', description: 'Threat Detection requires network knowledge' },
    { id: 'sd3', prerequisiteSkillId: 'sk2', dependentSkillId: 'sk18', dependencyType: 'enables', strength: 'strong', description: 'Linux enables security automation scripting' },
    { id: 'sd4', prerequisiteSkillId: 'sk1', dependentSkillId: 'sk18', dependencyType: 'enables', strength: 'strong', description: 'Python is the primary language for security automation' },
    { id: 'sd5', prerequisiteSkillId: 'sk3', dependentSkillId: 'sk8', dependencyType: 'supports', strength: 'strong', description: 'SIEM is the primary tool for Threat Detection in enterprise environments' },
    { id: 'sd6', prerequisiteSkillId: 'sk8', dependentSkillId: 'sk9', dependencyType: 'prerequisite', strength: 'strong', description: 'Threat Detection is prerequisite to Incident Response' },
    { id: 'sd7', prerequisiteSkillId: 'sk2', dependentSkillId: 'sk5', dependencyType: 'prerequisite', strength: 'moderate', description: 'Docker runs on Linux environments' },
    { id: 'sd8', prerequisiteSkillId: 'sk5', dependentSkillId: 'sk6', dependencyType: 'prerequisite', strength: 'strong', description: 'Kubernetes orchestrates Docker containers' },
    { id: 'sd9', prerequisiteSkillId: 'sk5', dependentSkillId: 'sk7', dependencyType: 'supports', strength: 'strong', description: 'Docker is central to DevSecOps pipelines' },
    { id: 'sd10', prerequisiteSkillId: 'sk1', dependentSkillId: 'sk7', dependencyType: 'supports', strength: 'moderate', description: 'Python is used for CI/CD scripting in DevSecOps' },
    { id: 'sd11', prerequisiteSkillId: 'sk4', dependentSkillId: 'sk7', dependencyType: 'related-to', strength: 'moderate', description: 'Cloud Security knowledge is essential for DevSecOps in cloud environments' },
    { id: 'sd12', prerequisiteSkillId: 'sk2', dependentSkillId: 'sk4', dependencyType: 'prerequisite', strength: 'moderate', description: 'Linux skills underpin cloud server administration' },
    { id: 'sd13', prerequisiteSkillId: 'sk15', dependentSkillId: 'sk4', dependencyType: 'prerequisite', strength: 'moderate', description: 'Networking fundamentals required for cloud security' },
    { id: 'sd14', prerequisiteSkillId: 'sk10', dependentSkillId: 'sk11', dependencyType: 'prerequisite', strength: 'strong', description: 'IAM is the foundation of Zero Trust implementation' },
    { id: 'sd15', prerequisiteSkillId: 'sk3', dependentSkillId: 'sk22', dependencyType: 'supports', strength: 'moderate', description: 'SIEM platforms ingest threat intelligence feeds' },
    { id: 'sd16', prerequisiteSkillId: 'sk18', dependentSkillId: 'sk7', dependencyType: 'part-of', strength: 'strong', description: 'Security Automation is a core component of DevSecOps' },
    { id: 'sd17', prerequisiteSkillId: 'sk1', dependentSkillId: 'sk3', dependencyType: 'supports', strength: 'moderate', description: 'Python used for custom SIEM integrations and queries' },
    { id: 'sd18', prerequisiteSkillId: 'sk9', dependentSkillId: 'sk23', dependencyType: 'part-of', strength: 'strong', description: 'Root Cause Analysis is integral to incident response' },
];
// ============================================================
// CAPABILITIES
// ============================================================
exports.capabilities = [
    {
        id: 'cap1', name: 'SOC Operations', description: 'Ability to staff and operate a Security Operations Center',
        requiredSkillIds: ['sk3', 'sk8', 'sk9', 'sk15', 'sk22'],
        jobRoleIds: ['jr1', 'jr7'],
        coverageScore: 42,
        missingSkillIds: ['sk3', 'sk22'],
        partialSkillIds: ['sk8']
    },
    {
        id: 'cap2', name: 'Cloud Security Engineering', description: 'Design and implement security controls for cloud environments',
        requiredSkillIds: ['sk4', 'sk5', 'sk6', 'sk10', 'sk11', 'sk2'],
        jobRoleIds: ['jr3'],
        coverageScore: 28,
        missingSkillIds: ['sk6', 'sk11'],
        partialSkillIds: ['sk4', 'sk5']
    },
    {
        id: 'cap3', name: 'DevSecOps Pipeline', description: 'Build and maintain secure CI/CD pipelines with integrated security testing',
        requiredSkillIds: ['sk7', 'sk5', 'sk6', 'sk1', 'sk2', 'sk18'],
        jobRoleIds: ['jr4'],
        coverageScore: 22,
        missingSkillIds: ['sk7', 'sk6'],
        partialSkillIds: ['sk5', 'sk18']
    },
    {
        id: 'cap4', name: 'Security Automation', description: 'Automate threat detection, response, and security workflows using scripting',
        requiredSkillIds: ['sk1', 'sk2', 'sk18', 'sk3'],
        jobRoleIds: ['jr4', 'jr1'],
        coverageScore: 38,
        missingSkillIds: ['sk3'],
        partialSkillIds: ['sk18']
    },
    {
        id: 'cap5', name: 'Threat Intelligence Operations', description: 'Collect, analyze and operationalize threat intelligence',
        requiredSkillIds: ['sk22', 'sk8', 'sk9', 'sk3'],
        jobRoleIds: ['jr8'],
        coverageScore: 35,
        missingSkillIds: ['sk22'],
        partialSkillIds: ['sk3']
    },
];
// ============================================================
// INDUSTRY SOURCES
// ============================================================
exports.industrySources = [
    { id: 'is1', name: 'SANS Cybersecurity Workforce Report 2026', type: 'industry-report', publisher: 'SANS Institute', publishedDate: '2026-01-10', freshnessScore: 98, freshnessCategory: 'very-fresh', extractedSkillIds: ['sk3', 'sk8', 'sk9', 'sk22', 'sk18'] },
    { id: 'is2', name: 'Gartner Security Trends 2025-2026', type: 'trend-report', publisher: 'Gartner', publishedDate: '2025-11-15', freshnessScore: 89, freshnessCategory: 'fresh', extractedSkillIds: ['sk4', 'sk11', 'sk24', 'sk7', 'sk6'] },
    { id: 'is3', name: 'ISC² Cybersecurity Workforce Study 2025', type: 'survey', publisher: 'ISC²', publishedDate: '2025-09-01', freshnessScore: 82, freshnessCategory: 'fresh', extractedSkillIds: ['sk1', 'sk2', 'sk3', 'sk8', 'sk9', 'sk17'] },
    { id: 'is4', name: 'LinkedIn Jobs Emerging Skills Report 2024', type: 'survey', publisher: 'LinkedIn', publishedDate: '2024-12-01', freshnessScore: 71, freshnessCategory: 'moderate', extractedSkillIds: ['sk7', 'sk4', 'sk6', 'sk11', 'sk22'] },
    { id: 'is5', name: 'ISACA State of Cybersecurity 2024', type: 'industry-report', publisher: 'ISACA', publishedDate: '2024-06-01', freshnessScore: 65, freshnessCategory: 'moderate', extractedSkillIds: ['sk17', 'sk21', 'sk10', 'sk25'] },
];
// ============================================================
// JOB DESCRIPTIONS
// ============================================================
exports.jobDescriptions = [
    {
        id: 'jd1', sourceId: 'is3', title: 'SOC Analyst Level 1', company: 'CyberDefend Corp', location: 'Austin, TX',
        publishedDate: '2026-01-08',
        rawText: 'We are seeking a SOC Analyst to join our 24/7 Security Operations Center. The ideal candidate will have hands-on experience with SIEM platforms (Splunk preferred), threat detection and alert triage, and incident response procedures. Must be proficient in Linux command line. Experience with Python for log analysis is a plus.',
        requiredSkillIds: ['sk3', 'sk8', 'sk9', 'sk2', 'sk15'], domain: 'Security Operations', seniorityLevel: 'entry'
    },
    {
        id: 'jd2', sourceId: 'is3', title: 'Cloud Security Engineer', company: 'CloudGuard Technologies', location: 'Seattle, WA',
        publishedDate: '2026-01-12',
        rawText: 'Looking for a Cloud Security Engineer to design and implement security controls across our AWS and Azure environments. Required: Cloud security architecture, Kubernetes security, Docker security, IAM, Zero Trust implementation. DevSecOps experience strongly preferred.',
        requiredSkillIds: ['sk4', 'sk5', 'sk6', 'sk10', 'sk11', 'sk7'], domain: 'Cloud Security', seniorityLevel: 'mid'
    },
    {
        id: 'jd3', sourceId: 'is1', title: 'DevSecOps Engineer', company: 'FinSec Solutions', location: 'New York, NY',
        publishedDate: '2026-01-15',
        rawText: 'Seeking a DevSecOps Engineer to embed security into our CI/CD pipelines. Must have expertise in Docker, Kubernetes, Python automation, Linux systems administration, and security automation tools (SOAR). Cloud security knowledge essential.',
        requiredSkillIds: ['sk7', 'sk5', 'sk6', 'sk1', 'sk2', 'sk18', 'sk4'], domain: 'DevSecOps', seniorityLevel: 'mid'
    },
    {
        id: 'jd4', sourceId: 'is3', title: 'Cybersecurity Analyst', company: 'NationalBank Security', location: 'Chicago, IL',
        publishedDate: '2025-12-20',
        rawText: 'Join our team as a Cybersecurity Analyst. Required skills: Threat detection, SIEM monitoring, incident response, risk management, vulnerability management, compliance (GDPR, PCI-DSS). Experience with threat intelligence platforms is a significant advantage.',
        requiredSkillIds: ['sk8', 'sk3', 'sk9', 'sk17', 'sk25', 'sk22', 'sk21'], domain: 'Cybersecurity', seniorityLevel: 'entry'
    },
    {
        id: 'jd5', sourceId: 'is3', title: 'Security Engineer', company: 'Meridian Financial', location: 'Boston, MA',
        publishedDate: '2025-12-15',
        rawText: 'Security Engineer to design and implement security solutions. Must have: Python, Linux, networking, web application security, IAM, vulnerability management. Zero Trust network architecture experience preferred.',
        requiredSkillIds: ['sk1', 'sk2', 'sk15', 'sk13', 'sk10', 'sk25', 'sk11'], domain: 'Security Engineering', seniorityLevel: 'mid'
    },
    {
        id: 'jd6', sourceId: 'is2', title: 'Threat Intelligence Analyst', company: 'ThreatFocus Inc', location: 'Remote',
        publishedDate: '2025-11-30',
        rawText: 'Threat Intelligence Analyst to collect and analyze CTI. Required: SIEM experience, threat hunting, incident response, MITRE ATT&CK framework, vulnerability management. Python scripting for automation required.',
        requiredSkillIds: ['sk22', 'sk3', 'sk8', 'sk9', 'sk25', 'sk1'], domain: 'Threat Intelligence', seniorityLevel: 'mid'
    },
    {
        id: 'jd7', sourceId: 'is1', title: 'Incident Response Analyst', company: 'CrisisResponse LLC', location: 'Washington, DC',
        publishedDate: '2026-01-05',
        rawText: 'Senior IR Analyst for our DFIR team. Required: Incident response methodologies, digital forensics, malware analysis, root cause analysis, SIEM. Must be experienced in post-incident reporting and evidence chain of custody.',
        requiredSkillIds: ['sk9', 'sk19', 'sk20', 'sk23', 'sk3', 'sk8'], domain: 'Forensics', seniorityLevel: 'mid'
    },
    {
        id: 'jd8', sourceId: 'is5', title: 'GRC Analyst', company: 'ComplianceFirst', location: 'Houston, TX',
        publishedDate: '2024-10-15',
        rawText: 'GRC Analyst to manage risk assessments and compliance programs. Required: Risk management, NIST CSF, ISO 27001, GDPR, PCI-DSS, SOC 2 compliance. Familiarity with identity management frameworks is a plus.',
        requiredSkillIds: ['sk17', 'sk21', 'sk10', 'sk25'], domain: 'Governance', seniorityLevel: 'mid'
    },
    {
        id: 'jd9', sourceId: 'is4', title: 'Penetration Tester', company: 'RedTeam Experts', location: 'Dallas, TX',
        publishedDate: '2024-11-20',
        rawText: 'Experienced penetration tester for our red team. Must have: Penetration testing methodologies, web application security, network security, Linux, Python. Malware analysis experience is a plus.',
        requiredSkillIds: ['sk16', 'sk13', 'sk15', 'sk2', 'sk1', 'sk25'], domain: 'Offensive Security', seniorityLevel: 'mid'
    },
    {
        id: 'jd10', sourceId: 'is2', title: 'Cloud Security Architect', company: 'CloudFirst Consulting', location: 'San Francisco, CA',
        publishedDate: '2025-10-01',
        rawText: 'Cloud Security Architect for enterprise cloud transformations. Required: Cloud security architecture (AWS/Azure/GCP), Zero Trust, SASE framework knowledge, IAM, Kubernetes security, DevSecOps. Must understand cloud compliance frameworks.',
        requiredSkillIds: ['sk4', 'sk11', 'sk24', 'sk10', 'sk6', 'sk7', 'sk21'], domain: 'Cloud Security', seniorityLevel: 'senior'
    },
    {
        id: 'jd11', sourceId: 'is4', title: 'Security Automation Engineer', company: 'AutoSecure Technologies', location: 'Remote',
        publishedDate: '2024-09-15',
        rawText: 'Security Automation Engineer to build SOAR playbooks and automated security workflows. Required: Python, Linux, SIEM integration, security scripting, Docker. Experience building automated incident response workflows.',
        requiredSkillIds: ['sk18', 'sk1', 'sk2', 'sk3', 'sk5'], domain: 'Security Engineering', seniorityLevel: 'mid'
    },
    {
        id: 'jd12', sourceId: 'is1', title: 'SOC Lead / Tier 3 Analyst', company: 'MegaCorp CISO Office', location: 'Atlanta, GA',
        publishedDate: '2026-01-18',
        rawText: 'Lead SOC Analyst (Tier 3) to handle advanced threats and mentor junior analysts. Required: Advanced SIEM administration, threat hunting, threat intelligence, security automation with Python, malware analysis, incident response leadership.',
        requiredSkillIds: ['sk3', 'sk8', 'sk22', 'sk1', 'sk20', 'sk9', 'sk18'], domain: 'Security Operations', seniorityLevel: 'senior'
    },
];
// ============================================================
// INDUSTRY REPORTS
// ============================================================
exports.industryReports = [
    {
        id: 'ir1', sourceId: 'is1',
        title: 'SANS Cybersecurity Workforce Report 2026',
        publisher: 'SANS Institute', publishedDate: '2026-01-10',
        summary: 'Critical shortage of SIEM-proficient SOC analysts. Organizations report that 68% of entry-level candidates lack hands-on SIEM experience despite having cybersecurity degrees.',
        keyFindings: [
            'SIEM skills are the most requested and most scarce skill set for SOC positions',
            'Security automation capabilities are increasingly expected even at entry level',
            'Threat intelligence operationalization remains a significant skill gap',
            '72% of hiring managers report graduates lack practical cloud security exposure',
        ],
        skillTrends: [
            { skillId: 'sk3', trend: 'growing', evidenceText: 'SIEM demand up 34% year-over-year across all security roles' },
            { skillId: 'sk18', trend: 'growing', evidenceText: 'Security automation skills increasingly required even at entry level' },
            { skillId: 'sk22', trend: 'growing', evidenceText: 'CTI platforms adoption accelerating across enterprise SOCs' },
        ]
    },
    {
        id: 'ir2', sourceId: 'is2',
        title: 'Gartner Security and Risk Trends 2025-2026',
        publisher: 'Gartner', publishedDate: '2025-11-15',
        summary: 'Zero Trust and SASE architectures are rapidly replacing traditional perimeter security. Cloud-native security skills are now table stakes for security engineers.',
        keyFindings: [
            'By 2027, 60% of enterprises will have replaced legacy VPNs with Zero Trust/SASE solutions',
            'Cloud security skills gap is widening despite increased university coverage',
            'DevSecOps adoption creates strong demand for engineers who can bridge development and security',
            'Container security (Docker/Kubernetes) is now a core security engineering requirement',
        ],
        skillTrends: [
            { skillId: 'sk11', trend: 'growing', evidenceText: 'Zero Trust adoption growing 40% YoY as enterprises replace perimeter security' },
            { skillId: 'sk24', trend: 'growing', evidenceText: 'SASE emerging as dominant cloud networking and security convergence model' },
            { skillId: 'sk7', trend: 'growing', evidenceText: 'DevSecOps becoming standard practice in enterprise software development' },
            { skillId: 'sk6', trend: 'growing', evidenceText: 'Kubernetes security skills demanded in 78% of cloud security job postings' },
        ]
    },
    {
        id: 'ir3', sourceId: 'is3',
        title: 'ISC² Cybersecurity Workforce Study 2025',
        publisher: 'ISC²', publishedDate: '2025-09-01',
        summary: 'The global cybersecurity workforce gap reached 4.8 million professionals in 2025. Core technical skills remain underdeveloped in many academic programs.',
        keyFindings: [
            'Python and Linux remain the most foundational skills for all cybersecurity roles',
            'Only 23% of academic programs include dedicated SIEM lab training',
            'Incident response practical training is cited as the most needed curriculum improvement',
            'Cloud security skills are now required in 71% of all cybersecurity job postings',
        ],
        skillTrends: [
            { skillId: 'sk1', trend: 'growing', evidenceText: 'Python demand in security roles up 28% over prior year' },
            { skillId: 'sk4', trend: 'growing', evidenceText: 'Cloud security required in 71% of all cybersecurity postings in 2025' },
            { skillId: 'sk9', trend: 'stable', evidenceText: 'Incident response remains a stable high-demand skill across all organization sizes' },
        ]
    },
];
// ============================================================
// EVIDENCE RECORDS
// ============================================================
exports.evidenceRecords = [
    { id: 'ev1', sourceId: 'is1', skillId: 'sk3', relevantText: 'SIEM demand up 34% year-over-year. Organizations report 68% of graduates lack hands-on SIEM experience.', confidence: 0.94, freshnessScore: 98, freshnessCategory: 'very-fresh', extractionMethod: 'explicit', publishedDate: '2026-01-10', role: 'SOC Analyst', verified: true },
    { id: 'ev2', sourceId: 'is3', skillId: 'sk3', relevantText: 'Only 23% of academic programs include dedicated SIEM lab training.', confidence: 0.91, freshnessScore: 82, freshnessCategory: 'fresh', extractionMethod: 'explicit', publishedDate: '2025-09-01', role: 'SOC Analyst', verified: true },
    { id: 'ev3', sourceId: 'jd1', skillId: 'sk3', relevantText: 'hands-on experience with SIEM platforms (Splunk preferred)', confidence: 0.97, freshnessScore: 98, freshnessCategory: 'very-fresh', extractionMethod: 'explicit', publishedDate: '2026-01-08', role: 'SOC Analyst', verified: true },
    { id: 'ev4', sourceId: 'jd4', skillId: 'sk3', relevantText: 'SIEM monitoring experience required for alert triage and security event correlation', confidence: 0.96, freshnessScore: 95, freshnessCategory: 'very-fresh', extractionMethod: 'explicit', publishedDate: '2025-12-20', role: 'Cybersecurity Analyst', verified: true },
    { id: 'ev5', sourceId: 'jd12', skillId: 'sk3', relevantText: 'Advanced SIEM administration required for Tier 3 SOC leadership role', confidence: 0.95, freshnessScore: 99, freshnessCategory: 'very-fresh', extractionMethod: 'explicit', publishedDate: '2026-01-18', role: 'SOC Lead', verified: true },
    { id: 'ev6', sourceId: 'is2', skillId: 'sk4', relevantText: 'Cloud security skills now table stakes for security engineers. Cloud-native security is no longer optional.', confidence: 0.92, freshnessScore: 89, freshnessCategory: 'fresh', extractionMethod: 'explicit', publishedDate: '2025-11-15', role: 'Cloud Security Engineer', verified: true },
    { id: 'ev7', sourceId: 'is3', skillId: 'sk4', relevantText: 'Cloud security skills required in 71% of all cybersecurity job postings in 2025.', confidence: 0.95, freshnessScore: 82, freshnessCategory: 'fresh', extractionMethod: 'explicit', publishedDate: '2025-09-01', role: 'Security Engineer', verified: true },
    { id: 'ev8', sourceId: 'jd2', skillId: 'sk4', relevantText: 'Cloud security architecture across AWS and Azure environments. Required for senior Cloud Security Engineer.', confidence: 0.98, freshnessScore: 99, freshnessCategory: 'very-fresh', extractionMethod: 'explicit', publishedDate: '2026-01-12', role: 'Cloud Security Engineer', verified: true },
    { id: 'ev9', sourceId: 'is2', skillId: 'sk7', relevantText: 'DevSecOps becoming standard practice in enterprise software development.', confidence: 0.88, freshnessScore: 89, freshnessCategory: 'fresh', extractionMethod: 'explicit', publishedDate: '2025-11-15', role: 'DevSecOps Engineer', verified: true },
    { id: 'ev10', sourceId: 'jd3', skillId: 'sk7', relevantText: 'Seeking DevSecOps Engineer to embed security into CI/CD pipelines.', confidence: 0.97, freshnessScore: 98, freshnessCategory: 'very-fresh', extractionMethod: 'explicit', publishedDate: '2026-01-15', role: 'DevSecOps Engineer', verified: true },
    { id: 'ev11', sourceId: 'jd11', skillId: 'sk18', relevantText: 'Python, Linux, SIEM integration, security scripting for automated incident response workflows.', confidence: 0.93, freshnessScore: 68, freshnessCategory: 'moderate', extractionMethod: 'explicit', publishedDate: '2024-09-15', role: 'Security Automation Engineer', verified: true },
    { id: 'ev12', sourceId: 'is1', skillId: 'sk18', relevantText: 'Security automation capabilities increasingly expected even at entry level.', confidence: 0.90, freshnessScore: 98, freshnessCategory: 'very-fresh', extractionMethod: 'explicit', publishedDate: '2026-01-10', role: 'SOC Analyst', verified: true },
    { id: 'ev13', sourceId: 'is2', skillId: 'sk11', relevantText: 'Zero Trust adoption growing 40% YoY as enterprises replace perimeter security models.', confidence: 0.87, freshnessScore: 89, freshnessCategory: 'fresh', extractionMethod: 'explicit', publishedDate: '2025-11-15', role: 'Security Architect', verified: true },
    { id: 'ev14', sourceId: 'jd2', skillId: 'sk11', relevantText: 'Zero Trust implementation required for Cloud Security Engineer position.', confidence: 0.96, freshnessScore: 99, freshnessCategory: 'very-fresh', extractionMethod: 'explicit', publishedDate: '2026-01-12', role: 'Cloud Security Engineer', verified: true },
    { id: 'ev15', sourceId: 'is2', skillId: 'sk24', relevantText: 'SASE emerging as dominant cloud networking and security convergence model.', confidence: 0.79, freshnessScore: 89, freshnessCategory: 'fresh', extractionMethod: 'explicit', publishedDate: '2025-11-15', role: 'Cloud Security Architect', verified: false },
    { id: 'ev16', sourceId: 'is1', skillId: 'sk22', relevantText: 'CTI platforms adoption accelerating across enterprise SOCs. Threat intelligence operationalization is a significant gap.', confidence: 0.85, freshnessScore: 98, freshnessCategory: 'very-fresh', extractionMethod: 'explicit', publishedDate: '2026-01-10', role: 'SOC Analyst', verified: true },
    { id: 'ev17', sourceId: 'jd7', skillId: 'sk23', relevantText: 'Investigate security incidents and determine their root causes. Post-incident reporting and evidence chain of custody.', confidence: 0.82, freshnessScore: 97, freshnessCategory: 'very-fresh', extractionMethod: 'inferred', publishedDate: '2026-01-05', role: 'Incident Response Analyst', verified: true },
    { id: 'ev18', sourceId: 'is4', skillId: 'sk6', relevantText: 'Kubernetes security skills demanded in 78% of cloud security job postings in 2024.', confidence: 0.86, freshnessScore: 71, freshnessCategory: 'moderate', extractionMethod: 'explicit', publishedDate: '2024-12-01', role: 'Cloud Security Engineer', verified: true },
    { id: 'ev19', sourceId: 'jd2', skillId: 'sk6', relevantText: 'Kubernetes security required for cloud security engineer role alongside Docker.', confidence: 0.97, freshnessScore: 99, freshnessCategory: 'very-fresh', extractionMethod: 'explicit', publishedDate: '2026-01-12', role: 'Cloud Security Engineer', verified: true },
    { id: 'ev20', sourceId: 'is5', skillId: 'sk26', relevantText: 'COBOL skills remain relevant in specific banking and government mainframe environments.', confidence: 0.60, freshnessScore: 65, freshnessCategory: 'moderate', extractionMethod: 'explicit', publishedDate: '2024-06-01', role: 'Legacy Systems Specialist', verified: false, conflictIds: ['ec1'] },
    { id: 'ev21', sourceId: 'is2', skillId: 'sk26', relevantText: 'Legacy mainframe programming skills declining in relevance for security-focused roles. Cloud migration reducing COBOL demand.', confidence: 0.75, freshnessScore: 89, freshnessCategory: 'fresh', extractionMethod: 'explicit', publishedDate: '2025-11-15', role: 'N/A', verified: true, conflictIds: ['ec1'] },
];
// ============================================================
// EVIDENCE CONFLICTS
// ============================================================
exports.evidenceConflicts = [
    {
        id: 'ec1',
        skillId: 'sk26',
        sourceAId: 'is5',
        sourceBId: 'is2',
        claimA: 'COBOL skills remain relevant in specific banking and government mainframe environments (ISACA 2024)',
        claimB: 'Legacy mainframe programming skills declining in relevance for security-focused roles (Gartner 2025)',
        conflictType: 'trend-direction',
        severity: 'medium',
        resolution: undefined,
        reviewRequired: true
    },
    {
        id: 'ec2',
        skillId: 'sk24',
        sourceAId: 'is2',
        sourceBId: 'is5',
        claimA: 'SASE is emerging as the dominant cloud networking and security model (Gartner 2025)',
        claimB: 'SASE adoption still in early stages with limited demand in SME segment (ISACA 2024)',
        conflictType: 'demand-level',
        severity: 'low',
        resolution: undefined,
        reviewRequired: true
    },
];
// ============================================================
// SKILL MAPPINGS
// ============================================================
exports.skillMappings = [
    { id: 'sm1', curriculumSkillId: 'sk3', industrySkillId: 'sk3', similarityScore: 0.62, matchType: 'partial', relationshipType: 'semantic', evidenceIds: ['ev1', 'ev2', 'ev3'], confidence: 0.74, mappedAt: '2026-01-15T09:45:00Z', notes: 'SIEM mentioned in learning outcomes but no dedicated lab course exists' },
    { id: 'sm2', curriculumSkillId: 'sk4', industrySkillId: 'sk4', similarityScore: 0.38, matchType: 'weak', relationshipType: 'keyword', evidenceIds: ['ev6', 'ev7', 'ev8'], confidence: 0.89, mappedAt: '2026-01-15T09:45:00Z', notes: 'Cloud security coverage superficial; only 1 elective course exists' },
    { id: 'sm3', curriculumSkillId: 'sk1', industrySkillId: 'sk1', similarityScore: 0.88, matchType: 'strong', relationshipType: 'exact', evidenceIds: ['ev11'], confidence: 0.92, mappedAt: '2026-01-15T09:45:00Z' },
    { id: 'sm4', curriculumSkillId: 'sk2', industrySkillId: 'sk2', similarityScore: 0.84, matchType: 'strong', relationshipType: 'exact', evidenceIds: [], confidence: 0.91, mappedAt: '2026-01-15T09:45:00Z' },
    { id: 'sm5', curriculumSkillId: 'sk9', industrySkillId: 'sk9', similarityScore: 0.72, matchType: 'partial', relationshipType: 'semantic', evidenceIds: ['ev17'], confidence: 0.87, mappedAt: '2026-01-15T09:45:00Z', notes: 'IR covered in theory but limited practical simulation exercises' },
    { id: 'sm6', curriculumSkillId: 'sk7', industrySkillId: 'sk7', similarityScore: 0.21, matchType: 'weak', relationshipType: 'inferred', evidenceIds: ['ev9', 'ev10'], confidence: 0.61, mappedAt: '2026-01-15T09:45:00Z', notes: 'DevSecOps partially covered across multiple courses but no cohesive coverage' },
    { id: 'sm7', curriculumSkillId: 'sk12', industrySkillId: 'sk12', similarityScore: 0.93, matchType: 'strong', relationshipType: 'exact', evidenceIds: [], confidence: 0.96, mappedAt: '2026-01-15T09:45:00Z' },
    { id: 'sm8', curriculumSkillId: 'sk15', industrySkillId: 'sk15', similarityScore: 0.91, matchType: 'strong', relationshipType: 'exact', evidenceIds: [], confidence: 0.97, mappedAt: '2026-01-15T09:45:00Z' },
    { id: 'sm9', curriculumSkillId: 'sk6', industrySkillId: 'sk6', similarityScore: 0.12, matchType: 'none', relationshipType: 'semantic', evidenceIds: ['ev18', 'ev19'], confidence: 0.91, mappedAt: '2026-01-15T09:45:00Z', notes: 'Kubernetes not covered in curriculum' },
    { id: 'sm10', curriculumSkillId: 'sk22', industrySkillId: 'sk22', similarityScore: 0.28, matchType: 'weak', relationshipType: 'inferred', evidenceIds: ['ev16'], confidence: 0.70, mappedAt: '2026-01-15T09:45:00Z', notes: 'Threat intelligence mentioned tangentially in SOC course' },
];
// ============================================================
// FINDINGS
// ============================================================
exports.findings = [
    {
        id: 'fi1', type: 'gap', title: 'Critical SIEM Skill Gap', severity: 'critical',
        description: 'SIEM tools and practices are demanded in 82% of security operations roles but only 8% of curriculum coverage exists. Students lack hands-on SIEM platform experience.',
        skillIds: ['sk3'], evidenceIds: ['ev1', 'ev2', 'ev3', 'ev4', 'ev5'],
        confidence: 0.94, affectedRoles: ['SOC Analyst', 'Cybersecurity Analyst', 'SOC Lead'],
        recommendation: 'Consider introducing a dedicated SIEM lab course or adding SIEM module to Security Operations Center course with hands-on Splunk/QRadar practice.',
        aiGenerated: true, isDemo: true, createdAt: '2026-01-15T09:45:00Z', status: 'pending'
    },
    {
        id: 'fi2', type: 'gap', title: 'DevSecOps Coverage Insufficient', severity: 'critical',
        description: 'DevSecOps is required in 79% of security engineering roles but curriculum only provides 10% coverage across fragmented courses with no dedicated DevSecOps pathway.',
        skillIds: ['sk7', 'sk5', 'sk6'], evidenceIds: ['ev9', 'ev10'],
        confidence: 0.86, affectedRoles: ['DevSecOps Engineer', 'Cloud Security Engineer', 'Security Engineer'],
        recommendation: 'Add a dedicated DevSecOps course covering CI/CD security, Docker/Kubernetes security, and security pipeline design.',
        aiGenerated: true, isDemo: true, createdAt: '2026-01-15T09:45:00Z', status: 'pending'
    },
    {
        id: 'fi3', type: 'gap', title: 'Cloud Security Depth Insufficient', severity: 'high',
        description: 'Cloud Security is required in 86% of security engineer/analyst roles but only 22% curriculum coverage exists, concentrated in a single optional elective.',
        skillIds: ['sk4', 'sk11'], evidenceIds: ['ev6', 'ev7', 'ev8'],
        confidence: 0.89, affectedRoles: ['Cloud Security Engineer', 'Security Engineer', 'Cloud Security Architect'],
        recommendation: 'Elevate Cloud Security from elective to core requirement. Add dedicated cloud security module covering AWS/Azure security controls.',
        aiGenerated: true, isDemo: true, createdAt: '2026-01-15T09:45:00Z', status: 'investigating'
    },
    {
        id: 'fi4', type: 'gap', title: 'Security Automation Gap', severity: 'high',
        description: 'Security Automation (SOAR) is emerging as an entry-level expectation but curriculum coverage is only 18%, limited to Python scripting basics.',
        skillIds: ['sk18'], evidenceIds: ['ev11', 'ev12'],
        confidence: 0.80, affectedRoles: ['SOC Analyst', 'DevSecOps Engineer', 'Security Automation Engineer'],
        recommendation: 'Add security automation module to Python for Security course, covering SOAR concepts and scripted response workflows.',
        aiGenerated: true, isDemo: true, createdAt: '2026-01-15T09:45:00Z', status: 'pending'
    },
    {
        id: 'fi5', type: 'gap', title: 'Threat Intelligence Absent from Curriculum', severity: 'high',
        description: 'Cyber Threat Intelligence (CTI) is required in 73% of analyst roles but curriculum coverage is only 20%, with no structured CTI framework instruction.',
        skillIds: ['sk22'], evidenceIds: ['ev16'],
        confidence: 0.78, affectedRoles: ['Threat Intelligence Analyst', 'Cybersecurity Analyst', 'SOC Analyst'],
        recommendation: 'Add Threat Intelligence module covering MITRE ATT&CK, CTI platforms, and IOC analysis to the Security Operations Center course.',
        aiGenerated: true, isDemo: true, createdAt: '2026-01-15T09:45:00Z', status: 'pending'
    },
    {
        id: 'fi6', type: 'obsolescence', title: 'COBOL Curriculum Coverage Under Review', severity: 'medium',
        description: 'COBOL programming has 45% curriculum coverage but only 12% industry demand with a declining trend. Evidence is conflicting across sources.',
        skillIds: ['sk26'], evidenceIds: ['ev20', 'ev21'],
        confidence: 0.65, affectedRoles: [],
        recommendation: 'Human review recommended. Evidence is conflicting. Some financial/government sectors still require COBOL.',
        aiGenerated: true, isDemo: true, createdAt: '2026-01-15T09:45:00Z', status: 'pending'
    },
    {
        id: 'fi7', type: 'bottleneck', title: 'Linux: High-Impact Bottleneck Detected', severity: 'high',
        description: 'Linux (65% coverage) is a prerequisite for Docker, Kubernetes, Cloud Security, Security Automation, and DevSecOps. Weak coverage creates cascading gaps across 5 downstream capabilities.',
        skillIds: ['sk2'], evidenceIds: [],
        confidence: 0.87, affectedRoles: ['DevSecOps Engineer', 'Cloud Security Engineer', 'SOC Analyst', 'Security Engineer'],
        recommendation: 'Strengthen Linux coverage with more advanced topics: container environments, security hardening, and scripting. Impact will cascade positively to multiple capabilities.',
        aiGenerated: true, isDemo: true, createdAt: '2026-01-15T09:45:00Z', status: 'pending'
    },
    {
        id: 'fi8', type: 'contradiction', title: 'Delivery Mismatch: Apply Security Tools vs. Theory-Heavy Coverage', severity: 'medium',
        description: 'Learning outcome LO10 states "Students will apply security tools to investigate web application vulnerabilities" but course co7 delivers 40% practical / 60% theory. Industry expects 70%+ practical exposure for this skill.',
        skillIds: ['sk13', 'sk16'], evidenceIds: [],
        confidence: 0.72, affectedRoles: ['Penetration Tester', 'Security Engineer'],
        recommendation: 'Review and restructure Web Application Security course to increase lab-based learning aligned with the stated learning outcome.',
        aiGenerated: true, isDemo: true, createdAt: '2026-01-15T09:45:00Z', status: 'pending'
    },
    {
        id: 'fi9', type: 'inferred-skill', title: 'Root Cause Analysis — Inferred Skill', severity: 'info',
        description: 'Learning outcome LO15 states "investigate security incidents and determine their root causes." This implies Root Cause Analysis competency, but no explicit course content covers RCA methodology.',
        skillIds: ['sk23'], evidenceIds: ['ev17'],
        confidence: 0.71, affectedRoles: ['Incident Response Analyst'],
        recommendation: 'Consider adding a structured RCA methodology module to the IR & Digital Forensics course.',
        aiGenerated: true, isDemo: true, createdAt: '2026-01-15T09:45:00Z', status: 'pending'
    },
    {
        id: 'fi10', type: 'dead-end', title: 'Potential Dead-End: COBOL Programming', severity: 'low',
        description: 'COBOL programming connects to limited industry roles and declining demand. The skill has weak forward-path connections to current security capabilities.',
        skillIds: ['sk26'], evidenceIds: ['ev20', 'ev21'],
        confidence: 0.62, affectedRoles: [],
        recommendation: 'Human review recommended. Consider whether course credits could be better allocated to emerging skills.',
        aiGenerated: true, isDemo: true, createdAt: '2026-01-15T09:45:00Z', status: 'pending'
    },
];
// ============================================================
// REVIEW DECISIONS
// ============================================================
exports.reviewDecisions = [
    {
        id: 'rd1', findingId: 'fi3', reviewerId: 'u2', reviewerName: 'Prof. James Okafor',
        action: 'investigating', notes: 'Confirmed with industry advisory board. Will propose Cloud Security as a core module from 2027 curriculum revision. Reviewing with department head.',
        timestamp: '2026-01-20T14:30:00Z', priority: 'high'
    },
];
// ============================================================
// AUDIT EVENTS
// ============================================================
exports.auditEvents = [
    { id: 'ae1', entityType: 'curriculum', entityId: 'cur1', action: 'CURRICULUM_UPLOADED', actorId: 'u1', actorName: 'Dr. Sarah Chen', notes: 'Initial curriculum upload for 2024 program review', timestamp: '2026-01-15T09:00:00Z' },
    { id: 'ae2', entityType: 'curriculum', entityId: 'cur1', action: 'CURRICULUM_ANALYZED', actorId: 'system', actorName: 'System (Demo AI)', notes: 'Full analysis pipeline completed. 25 skills extracted. 10 findings generated.', timestamp: '2026-01-15T09:45:00Z' },
    { id: 'ae3', entityType: 'finding', entityId: 'fi3', action: 'REVIEW_STARTED', actorId: 'u2', actorName: 'Prof. James Okafor', notes: 'Accepted for investigation', timestamp: '2026-01-20T14:30:00Z' },
    { id: 'ae4', entityType: 'review', entityId: 'rd1', action: 'DECISION_RECORDED', actorId: 'u2', actorName: 'Prof. James Okafor', after: { action: 'investigating', notes: 'Advisory board consultation initiated' }, timestamp: '2026-01-20T14:31:00Z' },
];
// ============================================================
// COVERAGE QUALITY
// ============================================================
exports.coverageQualities = [
    { skillId: 'sk1', presence: 90, depth: 70, practicalExposure: 75, assessment: 65, industryRelevance: 91, overallScore: 78 },
    { skillId: 'sk2', presence: 85, depth: 68, practicalExposure: 72, assessment: 60, industryRelevance: 88, overallScore: 74 },
    { skillId: 'sk3', presence: 20, depth: 10, practicalExposure: 5, assessment: 8, industryRelevance: 82, overallScore: 12 },
    { skillId: 'sk4', presence: 35, depth: 22, practicalExposure: 18, assessment: 15, industryRelevance: 86, overallScore: 25 },
    { skillId: 'sk5', presence: 25, depth: 15, practicalExposure: 12, assessment: 10, industryRelevance: 78, overallScore: 16 },
    { skillId: 'sk6', presence: 5, depth: 3, practicalExposure: 2, assessment: 0, industryRelevance: 72, overallScore: 4 },
    { skillId: 'sk7', presence: 15, depth: 10, practicalExposure: 8, assessment: 5, industryRelevance: 79, overallScore: 10 },
    { skillId: 'sk8', presence: 70, depth: 42, practicalExposure: 30, assessment: 38, industryRelevance: 84, overallScore: 45 },
    { skillId: 'sk9', presence: 75, depth: 50, practicalExposure: 45, assessment: 48, industryRelevance: 83, overallScore: 58 },
    { skillId: 'sk12', presence: 95, depth: 85, practicalExposure: 45, assessment: 80, industryRelevance: 68, overallScore: 76 },
    { skillId: 'sk15', presence: 95, depth: 82, practicalExposure: 68, assessment: 75, industryRelevance: 76, overallScore: 81 },
    { skillId: 'sk16', presence: 75, depth: 60, practicalExposure: 72, assessment: 65, industryRelevance: 75, overallScore: 68 },
    { skillId: 'sk17', presence: 80, depth: 65, practicalExposure: 20, assessment: 60, industryRelevance: 71, overallScore: 62 },
];
// ============================================================
// VOCABULARY DRIFT
// ============================================================
exports.vocabularyDrift = [
    { id: 'vd1', oldTerm: 'Network Security', newTerm: 'Zero Trust Architecture', domain: 'Network Security', trendDirection: 'rising', firstSeen: '2020-01-01', latestSeen: '2026-01-01', description: 'Traditional perimeter-based Network Security terminology is being replaced by Zero Trust in enterprise contexts', skillIds: ['sk15', 'sk11'] },
    { id: 'vd2', oldTerm: 'Intrusion Detection System', newTerm: 'SIEM / SOAR', domain: 'Security Operations', trendDirection: 'rising', firstSeen: '2018-01-01', latestSeen: '2026-01-01', description: 'IDS terminology increasingly subsumed by SIEM/SOAR platforms in modern SOC environments', skillIds: ['sk3', 'sk8'] },
    { id: 'vd3', oldTerm: 'Cyber Security', newTerm: 'Cybersecurity', domain: 'General', trendDirection: 'rising', firstSeen: '2015-01-01', latestSeen: '2026-01-01', description: 'Industry has standardized on the single-word form "Cybersecurity" in professional contexts', skillIds: [] },
    { id: 'vd4', oldTerm: 'Perimeter Security', newTerm: 'SASE / Cloud Security', domain: 'Network Security', trendDirection: 'rising', firstSeen: '2021-01-01', latestSeen: '2026-01-01', description: 'Cloud adoption has shifted perimeter security concepts toward SASE and cloud-native security models', skillIds: ['sk4', 'sk24'] },
    { id: 'vd5', oldTerm: 'Antivirus / Endpoint Protection', newTerm: 'EDR / XDR', domain: 'Endpoint Security', trendDirection: 'rising', firstSeen: '2019-01-01', latestSeen: '2026-01-01', description: 'Traditional AV terminology replaced by EDR/XDR (Extended Detection and Response) in modern security operations', skillIds: ['sk8'] },
];
// ============================================================
// SIMULATIONS
// ============================================================
exports.simulations = [
    {
        id: 'sim1', name: 'Improve SIEM + Cloud Security + DevSecOps',
        description: 'Simulate the projected impact of improving Linux, SIEM, Cloud Security, and DevSecOps coverage to 75%+ each.',
        skillImprovements: [
            { skillId: 'sk3', newCoverage: 75 },
            { skillId: 'sk4', newCoverage: 75 },
            { skillId: 'sk7', newCoverage: 70 },
            { skillId: 'sk2', newCoverage: 85 },
        ],
        currentAlignment: 48,
        projectedAlignment: 71,
        alignmentChange: 23,
        affectedCapabilities: ['cap1', 'cap2', 'cap3', 'cap4'],
        affectedRoles: ['SOC Analyst', 'Cloud Security Engineer', 'DevSecOps Engineer', 'Security Engineer'],
        rippleEffects: [
            { skillId: 'sk18', impact: 'Security Automation coverage improves due to stronger Linux and SIEM foundation', strength: 0.72 },
            { skillId: 'sk6', impact: 'Kubernetes comprehension improves with stronger Docker foundation', strength: 0.65 },
            { skillId: 'sk22', impact: 'Threat Intelligence capabilities strengthen with better SIEM platform knowledge', strength: 0.58 },
        ],
        isProjected: true, status: 'completed',
        createdAt: '2026-01-16T10:00:00Z', createdBy: 'u1'
    },
];
