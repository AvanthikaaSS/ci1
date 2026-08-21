// Core data model types for the Curriculum Intelligence Platform

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'reviewer' | 'analyst' | 'viewer';
  institution: string;
  createdAt: string;
}

export interface Institution {
  id: string;
  name: string;
  type: 'university' | 'college' | 'institute' | 'academy';
  country: string;
  department: string;
  createdAt: string;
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
  extractedText?: string;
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
  type: 'core' | 'elective' | 'lab' | 'project';
  learningOutcomeIds: string[];
  skillIds: string[];
  practicalPercent: number;
  theoryPercent: number;
}

export interface LearningOutcome {
  id: string;
  courseId: string;
  text: string;
  normalizedText: string;
  level: 'remember' | 'understand' | 'apply' | 'analyze' | 'evaluate' | 'create';
  associatedSkillIds: string[];
  conceptIds: string[];
}

export interface Skill {
  id: string;
  name: string;
  normalizedName: string;
  category: 'technical' | 'tool' | 'methodology' | 'concept' | 'soft';
  domain: string;
  description: string;
  aliases: string[];
  parentSkillId?: string;
  source: 'curriculum' | 'industry' | 'both';
  explicit: boolean;
  inferred: boolean;
  inferredFrom?: string;
  confidence: number;
  industryDemand: number;   // 0-100
  curriculumCoverage: number; // 0-100
  gapScore: number;
  trend: 'growing' | 'stable' | 'declining';
  halfLife: 'very-stable' | 'stable' | 'moderate' | 'volatile';
  halfLifeYears?: number;
  lastUpdated: string;
}

export interface SkillAlias {
  id: string;
  skillId: string;
  alias: string;
  relationship: 'abbreviation' | 'synonym' | 'variant' | 'older-term' | 'newer-term';
  confidence: number;
}

export interface SkillMapping {
  id: string;
  curriculumSkillId: string;
  industrySkillId: string;
  similarityScore: number;
  matchType: 'strong' | 'partial' | 'weak' | 'none';
  relationshipType: 'exact' | 'semantic' | 'keyword' | 'ontology' | 'inferred';
  evidenceIds: string[];
  confidence: number;
  notes?: string;
  mappedAt: string;
}

export interface SkillDependency {
  id: string;
  prerequisiteSkillId: string;
  dependentSkillId: string;
  dependencyType: 'prerequisite' | 'related-to' | 'part-of' | 'enables' | 'used-by' | 'supports';
  strength: 'strong' | 'moderate' | 'weak';
  description?: string;
}

export interface Capability {
  id: string;
  name: string;
  description: string;
  requiredSkillIds: string[];
  jobRoleIds: string[];
  coverageScore: number; // calculated
  missingSkillIds: string[];
  partialSkillIds: string[];
}

export interface JobRole {
  id: string;
  title: string;
  domain: string;
  requiredSkillIds: string[];
  niceToHaveSkillIds: string[];
  seniorityLevel: 'entry' | 'mid' | 'senior' | 'lead';
  demandScore: number;
}

export interface IndustrySource {
  id: string;
  name: string;
  type: 'job-description' | 'industry-report' | 'survey' | 'trend-report';
  publisher: string;
  publishedDate: string;
  url?: string;
  freshnessScore: number; // 0-100
  freshnessCategory: 'very-fresh' | 'fresh' | 'moderate' | 'aging' | 'stale';
  extractedSkillIds: string[];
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
  seniorityLevel: 'entry' | 'mid' | 'senior';
  salary?: string;
}

export interface IndustryReport {
  id: string;
  sourceId: string;
  title: string;
  publisher: string;
  publishedDate: string;
  summary: string;
  keyFindings: string[];
  skillTrends: { skillId: string; trend: 'growing' | 'stable' | 'declining'; evidenceText: string }[];
}

export interface Evidence {
  id: string;
  sourceId: string;
  skillId: string;
  relevantText: string;
  confidence: number;
  freshnessScore: number;
  freshnessCategory: 'very-fresh' | 'fresh' | 'moderate' | 'aging' | 'stale';
  extractionMethod: 'explicit' | 'inferred' | 'keyword' | 'semantic';
  publishedDate: string;
  role?: string;
  verified: boolean;
  conflictIds?: string[];
}

export interface EvidenceConflict {
  id: string;
  skillId: string;
  sourceAId: string;
  sourceBId: string;
  claimA: string;
  claimB: string;
  conflictType: 'demand-level' | 'trend-direction' | 'relevance' | 'terminology';
  severity: 'high' | 'medium' | 'low';
  resolution?: string;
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
  status: 'pending' | 'running' | 'completed' | 'failed';
  isProjected: boolean;
  createdAt: string;
  createdBy: string;
}

export interface ReviewDecision {
  id: string;
  findingId: string;
  reviewerId: string;
  reviewerName: string;
  action: 'accepted' | 'investigating' | 'deferred' | 'rejected';
  notes: string;
  timestamp: string;
  priority: 'high' | 'medium' | 'low';
}

export interface AuditEvent {
  id: string;
  entityType: 'finding' | 'review' | 'simulation' | 'curriculum' | 'skill';
  entityId: string;
  action: string;
  actorId: string;
  actorName: string;
  before?: Record<string, unknown>;
  after?: Record<string, unknown>;
  notes?: string;
  timestamp: string;
}

export interface CoverageQuality {
  skillId: string;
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

export interface GapSummary {
  skillId: string;
  skillName: string;
  industryDemand: number;
  curriculumCoverage: number;
  gapScore: number;
  severity: 'critical' | 'high' | 'medium' | 'low';
  affectedRoles: string[];
  evidenceCount: number;
  trend: 'growing' | 'stable' | 'declining';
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
