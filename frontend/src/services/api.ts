import axios from 'axios';
import type { ApiResponse, DashboardStats, Curriculum, Course, Skill, GapSummary, Evidence, Finding, Simulation, ReviewDecision, AuditEvent, Capability, SkillDependency, IndustrySource, JobDescription, IndustryReport, CoverageQuality, VocabularyDrift, OntologyNode, OntologyEdge } from '../types';

const API_BASE = '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' }
});

// Generic error handler
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const msg = error.response?.data?.error || error.message || 'An unexpected API error occurred';
    return Promise.reject(new Error(msg));
  }
);

// ============================================================
// Dashboard
// ============================================================
export const getDashboard = (): Promise<DashboardStats> =>
  api.get<ApiResponse<DashboardStats>>('/dashboard').then(r => r.data.data!);

// ============================================================
// Curriculum
// ============================================================
export const getCurricula = (): Promise<Curriculum[]> =>
  api.get<ApiResponse<Curriculum[]>>('/curriculum').then(r => r.data.data!);

export const getCurriculum = (id: string): Promise<Curriculum> =>
  api.get<ApiResponse<Curriculum>>(`/curriculum/${id}`).then(r => r.data.data!);

export const getCurriculumStatus = (id: string) =>
  api.get(`/curriculum/${id}/status`).then(r => r.data.data);

export const uploadCurriculum = (formData: FormData) =>
  api.post<ApiResponse<Curriculum>>('/curriculum/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }).then(r => r.data);

// ============================================================
// Courses & Learning Outcomes
// ============================================================
export const getCourses = (curriculumId?: string): Promise<Course[]> =>
  api.get<ApiResponse<Course[]>>('/courses', { params: curriculumId ? { curriculumId } : {} }).then(r => r.data.data!);

export const getLearningOutcomes = (courseId?: string) =>
  api.get('/learning-outcomes', { params: courseId ? { courseId } : {} }).then(r => r.data.data);

// ============================================================
// Skills
// ============================================================
export const getSkills = (params?: { source?: string; trend?: string; category?: string }): Promise<Skill[]> =>
  api.get<ApiResponse<Skill[]>>('/skills', { params }).then(r => r.data.data!);

export const getSkillDetail = (id: string) =>
  api.get(`/skills/${id}`).then(r => r.data.data);

export const getSkillAliases = () =>
  api.get('/skill-aliases').then(r => r.data.data);

// ============================================================
// Mappings
// ============================================================
export const getMappings = (matchType?: string) =>
  api.get('/mappings', { params: matchType ? { matchType } : {} }).then(r => r.data.data);

// ============================================================
// Gap Analysis
// ============================================================
export const getGaps = (params?: { severity?: string; minGap?: number }): Promise<GapSummary[]> =>
  api.get<ApiResponse<GapSummary[]>>('/gaps', { params }).then(r => r.data.data!);

// ============================================================
// Evidence
// ============================================================
export const getEvidence = (params?: { skillId?: string; sourceId?: string; role?: string; minConfidence?: number; freshnessCategory?: string }): Promise<Evidence[]> =>
  api.get<ApiResponse<Evidence[]>>('/evidence', { params }).then(r => r.data.data!);

export const getEvidenceConflicts = () =>
  api.get('/evidence-conflicts').then(r => r.data.data);

// ============================================================
// Industry
// ============================================================
export const getIndustrySources = (): Promise<IndustrySource[]> =>
  api.get<ApiResponse<IndustrySource[]>>('/industry-sources').then(r => r.data.data!);

export const getJobDescriptions = (params?: { domain?: string; seniorityLevel?: string }): Promise<JobDescription[]> =>
  api.get<ApiResponse<JobDescription[]>>('/job-descriptions', { params }).then(r => r.data.data!);

export const getIndustryReports = (): Promise<IndustryReport[]> =>
  api.get<ApiResponse<IndustryReport[]>>('/industry-reports').then(r => r.data.data!);

// ============================================================
// Capabilities & Roles
// ============================================================
export const getCapabilities = (): Promise<Capability[]> =>
  api.get<ApiResponse<Capability[]>>('/capabilities').then(r => r.data.data!);

export const getJobRoles = () =>
  api.get('/job-roles').then(r => r.data.data);

// ============================================================
// Dependencies & Ontology
// ============================================================
export const getDependencies = (params?: { skillId?: string; type?: string }): Promise<SkillDependency[]> =>
  api.get<ApiResponse<SkillDependency[]>>('/dependencies', { params }).then(r => r.data.data!);

export const getOntology = (): Promise<{ nodes: OntologyNode[]; edges: OntologyEdge[] }> =>
  api.get('/ontology').then(r => r.data.data);

// ============================================================
// Analysis
// ============================================================
export const getTrends = () => api.get('/trends').then(r => r.data.data);
export const getHealth = () => api.get('/health').then(r => r.data.data);
export const getObsolescence = () => api.get('/obsolescence').then(r => r.data.data);
export const getContradictions = () => api.get('/contradictions').then(r => r.data.data);
export const getVocabularyDrift = (): Promise<VocabularyDrift[]> =>
  api.get<ApiResponse<VocabularyDrift[]>>('/vocabulary-drift').then(r => r.data.data!);
export const getBottlenecks = () => api.get('/bottlenecks').then(r => r.data.data);
export const getDeadEnds = () => api.get('/dead-ends').then(r => r.data.data);
export const getCoverageQuality = (): Promise<CoverageQuality[]> =>
  api.get<ApiResponse<CoverageQuality[]>>('/coverage-quality').then(r => r.data.data!);
export const getMinimumChange = () => api.get('/minimum-change').then(r => r.data.data);

// ============================================================
// Findings
// ============================================================
export const getFindings = (params?: { type?: string; severity?: string; status?: string }): Promise<Finding[]> =>
  api.get<ApiResponse<Finding[]>>('/findings', { params }).then(r => r.data.data!);

export const getFindingDetail = (id: string) =>
  api.get(`/findings/${id}`).then(r => r.data.data);

// ============================================================
// Simulations
// ============================================================
export const getSimulations = (): Promise<Simulation[]> =>
  api.get<ApiResponse<Simulation[]>>('/simulations').then(r => r.data.data!);

export const runSimulation = (data: {
  name: string;
  description: string;
  skillImprovements: { skillId: string; newCoverage: number }[];
  createdBy?: string;
}): Promise<Simulation> =>
  api.post<ApiResponse<Simulation>>('/simulations', data).then(r => r.data.data!);

// ============================================================
// Reviews
// ============================================================
export const getReviews = (): Promise<ReviewDecision[]> =>
  api.get<ApiResponse<ReviewDecision[]>>('/reviews').then(r => r.data.data!);

export const submitReview = (data: {
  findingId: string;
  reviewerId?: string;
  reviewerName?: string;
  action: string;
  notes: string;
  priority?: string;
}): Promise<ReviewDecision> =>
  api.post<ApiResponse<ReviewDecision>>('/reviews', data).then(r => r.data.data!);

// ============================================================
// Audit
// ============================================================
export const getAuditTrail = (params?: { entityType?: string; actorId?: string }): Promise<AuditEvent[]> =>
  api.get<ApiResponse<AuditEvent[]>>('/audit', { params }).then(r => r.data.data!);

// ============================================================
// Reports
// ============================================================
export const getReport = () => api.get('/reports').then(r => r.data.data);

// ============================================================
// AI Analysis
// ============================================================
export const getAIAnalysis = (curriculumId: string) =>
  api.get(`/ai/analysis/${curriculumId}`).then(r => r.data.data);

export const getAIAnalyses = () =>
  api.get('/ai/analyses').then(r => r.data.data);

export const getAIStatus = () =>
  api.get('/ai/status').then(r => r.data.data);
