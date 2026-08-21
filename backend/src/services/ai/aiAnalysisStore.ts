export interface AIRecommendation {
  type:
    | 'course_enhancement'
    | 'new_module'
    | 'practical'
    | 'assessment'
    | 'other';

  action: string;
  reason: string;
  expectedImpact?: string;
  confidence: number;
}

export interface AIGapAnalysis {
  skill: string;

  industryDemand: number;

  curriculumCoverage: number;

  gap: number;

  severity:
    | 'critical'
    | 'high'
    | 'medium'
    | 'low';

  reason: string;

  curriculumEvidence: string[];

  industryEvidence: string[];

  affectedCapabilities: string[];

  affectedRoles: string[];

  confidence: number;

  classification:
    | 'OBSERVED'
    | 'INFERRED'
    | 'PROJECTED';

  recommendations: AIRecommendation[];
}

export interface AIAnalysisResult {
  curriculumId: string;

  model: string;

  analyzedAt: string;

  success: boolean;

  overallAlignment: number;

  curriculumSkills: string[];

  industrySkills: string[];

  gaps: AIGapAnalysis[];

  summary: string;

  aiAvailable: boolean;

  isDemo: boolean;

  error?: string;
}

const analysisStore =
  new Map<string, AIAnalysisResult>();

export function saveAIAnalysis(
  analysis: AIAnalysisResult
): void {
  analysisStore.set(
    analysis.curriculumId,
    analysis
  );
}

export function getAIAnalysis(
  curriculumId: string
): AIAnalysisResult | undefined {
  return analysisStore.get(curriculumId);
}

export function getAllAIAnalyses(): AIAnalysisResult[] {
  return Array.from(analysisStore.values());
}