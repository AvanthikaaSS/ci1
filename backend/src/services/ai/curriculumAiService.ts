import { askQwen, getQwenModel } from './ollamaService';

import {
  skills,
  jobDescriptions,
  jobRoles,
  capabilities
} from '../../data/seed';

import {
  AIAnalysisResult,
  AIGapAnalysis,
  AIRecommendation
} from './aiAnalysisStore';

interface CurriculumExtraction {
  subjects: string[];
  learningOutcomes: string[];
  technicalSkills: {
    name: string;
    context: string;
    confidence: number;
    explicit: boolean;
    inferred: boolean;
    inferenceReason?: string;
  }[];
  concepts: string[];
  extractedText: string;
}

const SYSTEM_PROMPT = `
You are the Curriculum Intelligence Engine for a university curriculum analysis platform.

Your task is to analyze curriculum evidence against industry requirements.

IMPORTANT RULES:

1. Use ONLY the evidence supplied in the prompt.
2. Never invent curriculum content.
3. Never invent industry evidence.
4. Never invent statistics.
5. Distinguish OBSERVED facts from INFERRED conclusions.
6. If evidence is insufficient, say so.
7. Recommendations are suggestions for human curriculum reviewers.
8. Never automatically recommend deleting a course.
9. Prefer improving existing courses where appropriate.
10. Practical exposure and assessment must be considered.
11. Return valid JSON only.
12. Do not return markdown.
13. Keep explanations concise but useful.
`;

export async function analyzeCurriculumWithQwen(
  curriculumId: string,
  curriculumText: string,
  extraction: CurriculumExtraction
): Promise<AIAnalysisResult> {

  const industrySnapshot =
    buildIndustrySnapshot();

  const curriculumSnapshot =
    buildCurriculumSnapshot(
      curriculumText,
      extraction
    );

  const prompt = `
Analyze this university curriculum against the supplied industry evidence.

========================
CURRICULUM
========================

${curriculumSnapshot}

========================
INDUSTRY REQUIREMENTS
========================

${industrySnapshot}

========================
TASK
========================

Identify:

1. Skills explicitly present in the curriculum.
2. Skills inferred from curriculum content.
3. Industry skills.
4. Strong matches.
5. Weakly covered skills.
6. Missing skills.
7. Significant curriculum-industry gaps.
8. Reason behind each important gap.
9. Evidence supporting each gap.
10. Affected capabilities.
11. Affected job roles.
12. Recommended recovery actions.

For every important gap:

- calculate the gap from the supplied demand and coverage values
- explain WHY the gap exists
- cite curriculum evidence
- cite industry evidence
- give confidence from 0 to 1
- classify the conclusion as OBSERVED or INFERRED

Recommendations may include:

- improving an existing course
- adding practical laboratory work
- improving assessments
- adding a small module
- introducing a new learning activity

Do NOT recommend removing a course automatically.

Return exactly this JSON structure:

{
  "summary": "",
  "curriculumSkills": [],
  "industrySkills": [],
  "gaps": [
    {
      "skill": "",
      "industryDemand": 0,
      "curriculumCoverage": 0,
      "gap": 0,
      "severity": "",
      "reason": "",
      "curriculumEvidence": [],
      "industryEvidence": [],
      "affectedCapabilities": [],
      "affectedRoles": [],
      "confidence": 0,
      "classification": "OBSERVED",
      "recommendations": [
        {
          "type": "",
          "action": "",
          "reason": "",
          "expectedImpact": "",
          "confidence": 0
        }
      ]
    }
  ]
}
`;

  const rawResponse =
    await askQwen(
      SYSTEM_PROMPT,
      prompt
    );

  const parsed =
    parseQwenJSON(rawResponse);

  const gaps =
    normalizeGaps(parsed.gaps || []);

  const overallAlignment =
    calculateOverallAlignment(gaps);

  return {
    curriculumId,

    model: getQwenModel(),

    analyzedAt:
      new Date().toISOString(),

    success: true,

    overallAlignment,

    curriculumSkills:
      parsed.curriculumSkills || [],

    industrySkills:
      parsed.industrySkills || [],

    gaps,

    summary:
      parsed.summary ||
      'Curriculum analysis completed.',

    aiAvailable: true,

    isDemo: false
  };
}

/**
 * Creates a compact industry representation.
 * We do not send unnecessary data to Qwen.
 */
function buildIndustrySnapshot(): string {

  const skillSnapshot =
    skills
      .filter(s => s.industryDemand > 0)
      .map(s => ({
        skill: s.name,
        aliases: s.aliases,
        industryDemand:
          s.industryDemand,
        trend: s.trend,
        domain: s.domain
      }));

  const roleSnapshot =
    jobRoles.map(role => ({
      role: role.title,
      domain: role.domain,
      requiredSkills:
        role.requiredSkillIds
          .map(id =>
            skills.find(s => s.id === id)?.name
          )
          .filter(Boolean),
      demand:
        role.demandScore
    }));

  const capabilitySnapshot =
    capabilities.map(cap => ({
      capability: cap.name,
      requiredSkills:
        cap.requiredSkillIds
          .map(id =>
            skills.find(s => s.id === id)?.name
          )
          .filter(Boolean)
    }));

  const evidenceSnapshot =
    jobDescriptions.map(job => ({
      role: job.title,
      company: job.company,
      domain: job.domain,
      requirements: job.rawText
    }));

  return JSON.stringify({
    skills: skillSnapshot,
    roles: roleSnapshot,
    capabilities: capabilitySnapshot,
    evidence: evidenceSnapshot
  });
}

/**
 * Compact curriculum representation.
 */
function buildCurriculumSnapshot(
  curriculumText: string,
  extraction: CurriculumExtraction
): string {

  return JSON.stringify({
    subjects:
      extraction.subjects,

    learningOutcomes:
      extraction.learningOutcomes,

    skills:
      extraction.technicalSkills,

    concepts:
      extraction.concepts,

    sourceText:
      curriculumText.substring(0, 30000)
  });
}

function normalizeGaps(
  rawGaps: any[]
): AIGapAnalysis[] {

  return rawGaps.map(gap => {

    const industryDemand =
      clampNumber(
        gap.industryDemand,
        0,
        100
      );

    const curriculumCoverage =
      clampNumber(
        gap.curriculumCoverage,
        0,
        100
      );

    // IMPORTANT:
    // Gap is calculated by backend,
    // not trusted from the LLM.
    const calculatedGap =
      Math.max(
        0,
        industryDemand -
        curriculumCoverage
      );

    const severity =
      classifyGap(
        calculatedGap
      );

    return {
      skill:
        String(gap.skill || 'Unknown Skill'),

      industryDemand,

      curriculumCoverage,

      gap:
        calculatedGap,

      severity,

      reason:
        String(
          gap.reason ||
          'No explanation provided.'
        ),

      curriculumEvidence:
        Array.isArray(
          gap.curriculumEvidence
        )
          ? gap.curriculumEvidence
          : [],

      industryEvidence:
        Array.isArray(
          gap.industryEvidence
        )
          ? gap.industryEvidence
          : [],

      affectedCapabilities:
        Array.isArray(
          gap.affectedCapabilities
        )
          ? gap.affectedCapabilities
          : [],

      affectedRoles:
        Array.isArray(
          gap.affectedRoles
        )
          ? gap.affectedRoles
          : [],

      confidence:
        clampNumber(
          gap.confidence,
          0,
          1
        ),

      classification:
        gap.classification ===
        'INFERRED'
          ? 'INFERRED'
          : 'OBSERVED',

      recommendations:
        normalizeRecommendations(
          gap.recommendations
        )
    };
  });
}

function normalizeRecommendations(
  recommendations: any
): AIRecommendation[] {

  if (!Array.isArray(recommendations)) {
    return [];
  }

  return recommendations.map(r => ({
    type:
      normalizeRecommendationType(
        r.type
      ),

    action:
      String(
        r.action ||
        ''
      ),

    reason:
      String(
        r.reason ||
        ''
      ),

    expectedImpact:
      r.expectedImpact
        ? String(r.expectedImpact)
        : undefined,

    confidence:
      clampNumber(
        r.confidence,
        0,
        1
      )
  }));
}

function normalizeRecommendationType(
  type: any
): AIRecommendation['type'] {

  const allowed = [
    'course_enhancement',
    'new_module',
    'practical',
    'assessment',
    'other'
  ];

  return allowed.includes(type)
    ? type
    : 'other';
}

function calculateOverallAlignment(
  gaps: AIGapAnalysis[]
): number {

  if (gaps.length === 0) {
    return 0;
  }

  const totalDemand =
    gaps.reduce(
      (sum, g) =>
        sum + g.industryDemand,
      0
    );

  if (totalDemand === 0) {
    return 0;
  }

  const weightedCoverage =
    gaps.reduce(
      (sum, g) =>
        sum +
        g.curriculumCoverage *
        g.industryDemand,
      0
    );

  return Math.round(
    weightedCoverage /
    totalDemand
  );
}

function classifyGap(
  gap: number
): 'critical' | 'high' | 'medium' | 'low' {

  if (gap >= 60) {
    return 'critical';
  }

  if (gap >= 40) {
    return 'high';
  }

  if (gap >= 20) {
    return 'medium';
  }

  return 'low';
}

function clampNumber(
  value: any,
  min: number,
  max: number
): number {

  const number =
    Number(value);

  if (!Number.isFinite(number)) {
    return min;
  }

  return Math.min(
    max,
    Math.max(min, number)
  );
}

function parseQwenJSON(
  response: string
): any {

  let cleaned =
    response
      .replace(/```json/gi, '')
      .replace(/```/g, '')
      .trim();

  // Find JSON if Qwen added explanatory text.
  const firstBrace =
    cleaned.indexOf('{');

  const lastBrace =
    cleaned.lastIndexOf('}');

  if (
    firstBrace >= 0 &&
    lastBrace > firstBrace
  ) {
    cleaned =
      cleaned.substring(
        firstBrace,
        lastBrace + 1
      );
  }

  try {
    return JSON.parse(cleaned);
  } catch (error) {
    console.error(
      '[Qwen] Invalid JSON response:',
      response
    );

    throw new Error(
      'Qwen3 returned invalid JSON.'
    );
  }
}