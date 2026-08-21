// Frontend TypeScript types mirroring backend models

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'reviewer' | 'analyst' | 'viewer';
  institution: string;
}

export interface Institution {
  id: string;
  name: string;
  type: string;
  country: string;
  department: string;
}

export interface Curriculum {
  id: string;
  institutionId: string;
  name: string;
  version: string;
  year: number;
  program: string;
  degree: string;
  totalCredits: number;
  status: 'uploaded' | 'processing' | 'extracted' | 'analyzed' | 'ready';
  uploadedAt: string;
  analyzedAt?: string;
  sourceFile?: string;
  notes?: string;
}

export interface Course {
  id: string;
  curriculumId: string;
  name: string;
  code: string;
  description: string;
  credits: number;
  semester: number;
  year: number;
  type: string;
  learningOutcomeIds: string[];
  skillIds: string[];
  practicalPercent: number;
  theoryPercent: number;
}

export interface LearningOutcome {
  id: string;
  courseId: string;
  text: string;
  level: string;
  associatedSkillIds: string[];
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  domain: string;
  description: string;
  aliases: string[];
  source: 'curriculum' | 'industry' | 'both';
  explicit: boolean;
  inferred: boolean;
  inferredFrom?: string;
  confidence: number;
  industryDemand: number;
  curriculumCoverage: number;
  gapScore: number;
  trend: 'growing' | 'stable' | 'declining';
  halfLife: string;
  halfLifeYears?: number;
}

export interface SkillMapping {
  id: string;
  curriculumSkillId: string;
  industrySkillId: string;
  similarityScore: number;
  matchType: 'strong' | 'partial' | 'weak' | 'none';
  relationshipType: string;
  evidenceIds: string[];
  confidence: number;
  notes?: string;
}

export interface SkillDependency {
  id: string;
  prerequisiteSkillId: string;
  dependentSkillId: string;
  dependencyType: string;
  strength: 'strong' | 'moderate' | 'weak';
  description?: string;
}

export interface Capability {
  id: string;
  name: string;
  description: string;
  requiredSkillIds: string[];
  coverageScore: number;
  missingSkillIds: string[];
  requiredSkills?: Skill[];
  missingSkills?: Skill[];
  roles?: JobRole[];
}

export interface JobRole {
  id: string;
  title: string;
  domain: string;
  requiredSkillIds: string[];
  niceToHaveSkillIds: string[];
  seniorityLevel: string;
  demandScore: number;
}

export interface IndustrySource {
  id: string;
  name: string;
  type: string;
  publisher: string;
  publishedDate: string;
  freshnessScore: number;
  freshnessCategory: string;
}

export interface JobDescription {
  id: string;
  sourceId: string;
  title: string;
  company: string;
  location: string;
  publishedDate: string;
  rawText: string;
  requiredSkillIds: string[];
  domain: string;
  seniorityLevel: string;
}

export interface IndustryReport {
  id: string;
  title: string;
  publisher: string;
  publishedDate: string;
  summary: string;
  keyFindings: string[];
  skillTrends: { skillId: string; trend: string; evidenceText: string }[];
}

export interface Evidence {
  id: string;
  sourceId: string;
  skillId: string;
  relevantText: string;
  confidence: number;
  freshnessScore: number;
  freshnessCategory: string;
  extractionMethod: string;
  publishedDate: string;
  role?: string;
  verified: boolean;
  conflictIds?: string[];
  sourceName?: string;
}

export interface EvidenceConflict {
  id: string;
  skillId: string;
  sourceAId: string;
  sourceBId: string;
  claimA: string;
  claimB: string;
  conflictType: string;
  severity: string;
  reviewRequired: boolean;
}

export interface Finding {
  id: string;
  type: 'gap' | 'strength' | 'obsolescence' | 'contradiction' | 'dead-end' | 'bottleneck' | 'inferred-skill' | 'conflict';
  title: string;
  description: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'info';
  skillIds: string[];
  evidenceIds: string[];
  confidence: number;
  affectedRoles: string[];
  recommendation?: string;
  aiGenerated: boolean;
  isDemo: boolean;
  createdAt: string;
  status: 'pending' | 'accepted' | 'investigating' | 'deferred' | 'resolved';
}

export interface Simulation {
  id: string;
  name: string;
  description: string;
  skillImprovements: { skillId: string; newCoverage: number }[];
  currentAlignment: number;
  projectedAlignment: number;
  alignmentChange: number;
  affectedCapabilities: string[];
  affectedRoles: string[];
  rippleEffects: { skillId: string; impact: string; strength: number }[];
  isProjected: boolean;
  status: string;
  createdAt: string;
}

export interface ReviewDecision {
  id: string;
  findingId: string;
  reviewerId: string;
  reviewerName: string;
  action: 'accepted' | 'investigating' | 'deferred' | 'rejected';
  notes: string;
  timestamp: string;
  priority: string;
  findingTitle?: string;
  findingSeverity?: string;
}

export interface AuditEvent {
  id: string;
  entityType: string;
  entityId: string;
  action: string;
  actorId: string;
  actorName: string;
  notes?: string;
  timestamp: string;
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
}

export interface GapSummary {
  skillId: string;
  skillName: string;
  industryDemand: number;
  curriculumCoverage: number;
  gapScore: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
  affectedRoles: string[];
  evidenceCount: number;
  trend: string;
}

export interface DashboardStats {
  overallAlignment: number;
  criticalGaps: number;
  strongSkills: number;
  weakSkills: number;
  absentSkills: number;
  evidenceConfidence: number;
  evidenceFreshness: number;
  curriculumHealth: number;
  emergingSkills: number;
  obsoleteAreas: number;
  bottlenecks: number;
  pendingReviews: number;
  totalFindings: number;
  totalCourses: number;
  totalSkills: number;
  totalEvidence: number;
}

export interface CoverageQuality {
  skillId: string;
  skillName?: string;
  presence: number;
  depth: number;
  practicalExposure: number;
  assessment: number;
  industryRelevance: number;
  overallScore: number;
}

export interface VocabularyDrift {
  id: string;
  oldTerm: string;
  newTerm: string;
  domain: string;
  trendDirection: 'rising' | 'falling';
  firstSeen: string;
  latestSeen: string;
  description: string;
  skillIds: string[];
}

export interface OntologyNode {
  id: string;
  type: 'skill' | 'capability' | 'jobRole' | 'course';
  label: string;
  data: Record<string, unknown>;
}

export interface OntologyEdge {
  id: string;
  source: string;
  target: string;
  type: string;
  strength: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  isDemo?: boolean;
}
