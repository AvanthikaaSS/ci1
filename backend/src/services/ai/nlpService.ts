/**
 * NLPService — Abstract NLP pipeline for skill extraction, normalization, and text analysis.
 * DEMO AI implementation — results are derived from keyword matching and heuristics.
 * Replace with a real NLP provider (spaCy API, AWS Comprehend, Google NLP, etc.) in production.
 */

export interface ExtractedSkill {
  name: string;
  context: string;
  confidence: number;
  explicit: boolean;
  inferred: boolean;
  inferenceReason?: string;
}

export interface NormalizationResult {
  originalTerm: string;
  normalizedTerm: string;
  aliases: string[];
  relationship: 'exact' | 'abbreviation' | 'synonym' | 'variant';
  confidence: number;
}

export interface DocumentExtraction {
  subjects: string[];
  learningOutcomes: string[];
  technicalSkills: ExtractedSkill[];
  concepts: string[];
  extractedText: string;
  isDemo: boolean;
}

// Known skill patterns for extraction
const SKILL_PATTERNS: { pattern: RegExp; skill: string; confidence: number }[] = [
  { pattern: /\bpython\b/i, skill: 'Python', confidence: 0.97 },
  { pattern: /\blinux\b|\bunix\b|\bbash\b/i, skill: 'Linux', confidence: 0.95 },
  { pattern: /\bsiem\b|security information and event management/i, skill: 'SIEM', confidence: 0.96 },
  { pattern: /\bcloud security\b|\baws security\b|\bazure security\b/i, skill: 'Cloud Security', confidence: 0.93 },
  { pattern: /\bdocker\b|\bcontaineriz/i, skill: 'Docker', confidence: 0.94 },
  { pattern: /\bkubernetes\b|\bk8s\b/i, skill: 'Kubernetes', confidence: 0.95 },
  { pattern: /\bdevsecops\b|devops security|shift.left/i, skill: 'DevSecOps', confidence: 0.88 },
  { pattern: /\bthreat detection\b|\bthreat hunting\b|\banomaly detection\b/i, skill: 'Threat Detection', confidence: 0.91 },
  { pattern: /\bincident response\b|\bdfir\b/i, skill: 'Incident Response', confidence: 0.93 },
  { pattern: /\biam\b|identity and access management|identity & access/i, skill: 'IAM', confidence: 0.89 },
  { pattern: /\bzero trust\b|zero.trust architecture|\bzta\b/i, skill: 'Zero Trust', confidence: 0.90 },
  { pattern: /\bcryptograph|\bencryption\b|\bpki\b|public key/i, skill: 'Cryptography', confidence: 0.92 },
  { pattern: /\bweb security\b|web application security|\bowasp\b|appsec/i, skill: 'Web Security', confidence: 0.90 },
  { pattern: /\bsql\b|\bdatabase\b|\bmysql\b|\bpostgres/i, skill: 'SQL', confidence: 0.88 },
  { pattern: /\bnetwork(ing)?\b|\btcp\/ip\b|\bfirewall\b/i, skill: 'Networking', confidence: 0.89 },
  { pattern: /\bpen(etration)? test|\bethical hack|\bred team/i, skill: 'Penetration Testing', confidence: 0.91 },
  { pattern: /\brisk management\b|\bnist\b|\biso 27001\b|\bgrc\b/i, skill: 'Risk Management', confidence: 0.87 },
  { pattern: /\bsecurity automation\b|\bsoar\b|\borchestration\b/i, skill: 'Security Automation', confidence: 0.85 },
  { pattern: /\bdigital forensics\b|\bforensic analysis\b|\bmemory forensics\b/i, skill: 'Digital Forensics', confidence: 0.90 },
  { pattern: /\bmalware analysis\b|\breverse engineering\b|\bsandbox/i, skill: 'Malware Analysis', confidence: 0.88 },
  { pattern: /\bcompliance\b|\bgdpr\b|\bhipaa\b|\bpci.dss\b|\bsoc 2\b/i, skill: 'Compliance & Regulation', confidence: 0.86 },
  { pattern: /\bthreat intelligence\b|\bcti\b|\bioc\b|\bmitre att&ck/i, skill: 'Threat Intelligence', confidence: 0.87 },
  { pattern: /\broot cause analysis\b|\brca\b|\bpost.incident/i, skill: 'Root Cause Analysis', confidence: 0.80 },
  { pattern: /\bsase\b|secure access service edge/i, skill: 'SASE', confidence: 0.85 },
  { pattern: /\bvulnerability management\b|\bvuln scan|\bcve/i, skill: 'Vulnerability Management', confidence: 0.89 },
];

// Inference patterns — skills implied by text but not explicitly stated
const INFERENCE_PATTERNS: { pattern: RegExp; skill: string; reason: string; confidence: number }[] = [
  { pattern: /investigate.*incident.*root cause/i, skill: 'Root Cause Analysis', reason: 'Text implies investigation and root cause determination', confidence: 0.71 },
  { pattern: /log analysis|log monitoring|event correlation/i, skill: 'SIEM', reason: 'Log analysis and event correlation are core SIEM functions', confidence: 0.68 },
  { pattern: /ci\/cd|pipeline.*security|build.*security/i, skill: 'DevSecOps', reason: 'CI/CD pipeline security references imply DevSecOps practices', confidence: 0.65 },
  { pattern: /threat feed|threat actor|ioc analysis/i, skill: 'Threat Intelligence', reason: 'Threat feed and IOC references imply CTI capabilities', confidence: 0.72 },
];

// Normalization map
const NORMALIZATION_MAP: Record<string, { normalized: string; aliases: string[] }> = {
  'cyber security': { normalized: 'Cybersecurity', aliases: ['cyber-security', 'information security', 'infosec'] },
  'siem': { normalized: 'SIEM', aliases: ['Security Information and Event Management', 'log management', 'Splunk', 'QRadar'] },
  'iam': { normalized: 'IAM', aliases: ['Identity and Access Management', 'access control', 'authentication'] },
  'devsecops': { normalized: 'DevSecOps', aliases: ['DevOps security', 'shift-left security', 'secure DevOps'] },
  'k8s': { normalized: 'Kubernetes', aliases: ['container orchestration', 'K8s'] },
  'dfir': { normalized: 'Incident Response', aliases: ['Digital Forensics and Incident Response', 'IR'] },
};

export class NLPService {
  readonly isDemo = true;
  readonly providerName = 'Local Demo NLP (Pattern Matching + Heuristics)';

  extractSkillsFromText(text: string): ExtractedSkill[] {
    const found = new Map<string, ExtractedSkill>();

    // Explicit skill extraction
    SKILL_PATTERNS.forEach(({ pattern, skill, confidence }) => {
      if (pattern.test(text)) {
        const match = text.match(pattern);
        const context = match ? this.extractContext(text, match.index || 0) : '';
        if (!found.has(skill)) {
          found.set(skill, { name: skill, context, confidence, explicit: true, inferred: false });
        }
      }
    });

    // Inferred skill extraction
    INFERENCE_PATTERNS.forEach(({ pattern, skill, reason, confidence }) => {
      if (pattern.test(text) && !found.has(skill)) {
        found.set(skill, {
          name: skill,
          context: '',
          confidence,
          explicit: false,
          inferred: true,
          inferenceReason: reason
        });
      }
    });

    return Array.from(found.values());
  }

  normalizeTerm(term: string): NormalizationResult {
    const lower = term.toLowerCase().trim();
    const mapping = NORMALIZATION_MAP[lower];
    if (mapping) {
      return {
        originalTerm: term,
        normalizedTerm: mapping.normalized,
        aliases: mapping.aliases,
        relationship: 'synonym',
        confidence: 0.95
      };
    }
    // Check if it's an abbreviation
    if (term.toUpperCase() === term && term.length <= 6) {
      return {
        originalTerm: term,
        normalizedTerm: term,
        aliases: [],
        relationship: 'abbreviation',
        confidence: 0.80
      };
    }
    return {
      originalTerm: term,
      normalizedTerm: term,
      aliases: [],
      relationship: 'exact',
      confidence: 1.0
    };
  }

  extractLearningOutcomes(text: string): string[] {
    const outcomePatterns = [
      /students will (be able to )?([^.!?]+)[.!?]/gi,
      /upon completion[^,]+, students (will|can) ([^.!?]+)[.!?]/gi,
      /learners (will|can|should) ([^.!?]+)[.!?]/gi,
      /\b(analyze|apply|design|develop|evaluate|implement|demonstrate|explain|identify|create) ([^.!?]+)[.!?]/gi,
    ];

    const outcomes: string[] = [];
    outcomePatterns.forEach(pattern => {
      let match;
      pattern.lastIndex = 0;
      while ((match = pattern.exec(text)) !== null) {
        const outcome = match[0].trim();
        if (outcome.length > 20 && outcome.length < 300) {
          outcomes.push(outcome);
        }
      }
    });

    return [...new Set(outcomes)].slice(0, 20);
  }

  extractSubjects(text: string): string[] {
    const subjectKeywords = [
      'Network Security', 'Operating Systems', 'Cloud Computing', 'Database Management',
      'Cybersecurity', 'Software Engineering', 'Python Programming', 'Cryptography',
      'Web Security', 'Digital Forensics', 'Malware Analysis', 'Penetration Testing',
      'Risk Management', 'Incident Response', 'Security Operations'
    ];

    return subjectKeywords.filter(subject =>
      new RegExp(subject, 'i').test(text)
    );
  }

  private extractContext(text: string, index: number, windowSize = 100): string {
    const start = Math.max(0, index - windowSize / 2);
    const end = Math.min(text.length, index + windowSize / 2);
    return text.substring(start, end).trim();
  }

  processDocument(rawText: string): DocumentExtraction {
    return {
      subjects: this.extractSubjects(rawText),
      learningOutcomes: this.extractLearningOutcomes(rawText),
      technicalSkills: this.extractSkillsFromText(rawText),
      concepts: this.extractConcepts(rawText),
      extractedText: rawText,
      isDemo: true
    };
  }

  private extractConcepts(text: string): string[] {
    const concepts = [
      'CIA triad', 'threat landscape', 'zero-day', 'attack vector', 'kill chain',
      'MITRE ATT&CK', 'defense in depth', 'least privilege', 'security posture',
      'vulnerability', 'exploit', 'payload', 'lateral movement', 'privilege escalation'
    ];
    return concepts.filter(c => new RegExp(c, 'i').test(text));
  }
}

export const nlpService = new NLPService();
