"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const multer_1 = __importDefault(require("multer"));
const uuid_1 = require("uuid");
const seed_1 = require("../data/seed");
const documentProcessingService_1 = require("../services/document/documentProcessingService");
const gapAnalysisEngine_1 = require("../services/analysis/gapAnalysisEngine");
const simulationEngine_1 = require("../services/simulation/simulationEngine");
const router = (0, express_1.Router)();
const upload = (0, multer_1.default)({ storage: multer_1.default.memoryStorage(), limits: { fileSize: 50 * 1024 * 1024 } });
// In-memory mutable store for reviews and audit events
const reviewStore = [...seed_1.reviewDecisions];
const auditStore = [...seed_1.auditEvents];
const curriculaStore = [...seed_1.curricula];
function addAuditEvent(event) {
    const newEvent = { ...event, id: (0, uuid_1.v4)() };
    auditStore.push(newEvent);
    return newEvent;
}
// ============================================================
// DASHBOARD
// ============================================================
router.get('/dashboard', (_req, res) => {
    res.json({ success: true, data: (0, gapAnalysisEngine_1.getDashboardStats)() });
});
// ============================================================
// INSTITUTIONS & USERS
// ============================================================
router.get('/institutions', (_req, res) => {
    res.json({ success: true, data: seed_1.institutions });
});
router.get('/users', (_req, res) => {
    res.json({ success: true, data: seed_1.users });
});
// ============================================================
// CURRICULUM
// ============================================================
router.get('/curriculum', (_req, res) => {
    res.json({ success: true, data: curriculaStore });
});
router.get('/curriculum/:id', (req, res) => {
    const cur = curriculaStore.find(c => c.id === req.params.id);
    if (!cur)
        return res.status(404).json({ success: false, error: 'Curriculum not found' });
    res.json({ success: true, data: cur });
});
router.post('/curriculum/upload', upload.single('file'), async (req, res) => {
    const file = req.file;
    if (!file) {
        return res.status(400).json({ success: false, error: 'No file uploaded. Please provide a PDF or text file.' });
    }
    const allowedTypes = ['application/pdf', 'text/plain', 'application/octet-stream'];
    if (!allowedTypes.includes(file.mimetype) && !file.originalname.endsWith('.pdf') && !file.originalname.endsWith('.txt')) {
        return res.status(400).json({ success: false, error: 'Invalid file type. Only PDF and text files are supported.' });
    }
    const curriculumId = (0, uuid_1.v4)();
    const newCurriculum = {
        id: curriculumId,
        institutionId: req.body.institutionId || 'inst1',
        name: req.body.name || `Uploaded Curriculum - ${file.originalname}`,
        version: req.body.version || '1.0',
        year: new Date().getFullYear(),
        program: req.body.program || 'General',
        degree: req.body.degree || 'Bachelor',
        totalCredits: 0,
        status: 'uploaded',
        uploadedAt: new Date().toISOString(),
        sourceFile: file.originalname,
        notes: 'DEMO DATA - Uploaded curriculum. Processing with local AI demo service.'
    };
    curriculaStore.push(newCurriculum);
    addAuditEvent({
        entityType: 'curriculum',
        entityId: curriculumId,
        action: 'CURRICULUM_UPLOADED',
        actorId: 'u1',
        actorName: 'Dr. Sarah Chen',
        notes: `File uploaded: ${file.originalname} (${Math.round(file.size / 1024)}KB)`,
        timestamp: new Date().toISOString()
    });
    // Start async processing
    newCurriculum.status = 'processing';
    documentProcessingService_1.documentProcessingService.processUploadedDocument(curriculumId, file.buffer, file.mimetype)
        .then(result => {
        const curIdx = curriculaStore.findIndex(c => c.id === curriculumId);
        if (curIdx !== -1) {
            curriculaStore[curIdx].status = result.success ? 'ready' : 'uploaded';
            curriculaStore[curIdx].analyzedAt = new Date().toISOString();
        }
        addAuditEvent({
            entityType: 'curriculum',
            entityId: curriculumId,
            action: result.success ? 'CURRICULUM_ANALYZED' : 'CURRICULUM_FAILED',
            actorId: 'system',
            actorName: 'System (Demo AI)',
            notes: result.success ? `Analysis complete. ${result.extraction?.technicalSkills.length || 0} skills extracted.` : result.error,
            timestamp: new Date().toISOString()
        });
    });
    res.status(201).json({
        success: true,
        data: newCurriculum,
        message: 'Curriculum uploaded. Processing started with Demo AI service.',
        isDemo: true
    });
});
router.get('/curriculum/:id/status', (req, res) => {
    const id = String(req.params.id);
    const status = (0, documentProcessingService_1.getProcessingStatus)(id);
    const cur = curriculaStore.find(c => c.id === id);
    if (!status && !cur)
        return res.status(404).json({ success: false, error: 'Curriculum not found' });
    res.json({
        success: true,
        data: status || { curriculumId: id, stage: cur?.status || 'unknown', progress: 100, message: 'Status unknown' }
    });
});
// ============================================================
// COURSES
// ============================================================
router.get('/courses', (req, res) => {
    const { curriculumId } = req.query;
    const filtered = curriculumId ? seed_1.courses.filter(c => c.curriculumId === curriculumId) : seed_1.courses;
    res.json({ success: true, data: filtered });
});
router.get('/courses/:id', (req, res) => {
    const course = seed_1.courses.find(c => c.id === req.params.id);
    if (!course)
        return res.status(404).json({ success: false, error: 'Course not found' });
    res.json({ success: true, data: course });
});
// ============================================================
// LEARNING OUTCOMES
// ============================================================
router.get('/learning-outcomes', (req, res) => {
    const { courseId } = req.query;
    const filtered = courseId ? seed_1.learningOutcomes.filter(lo => lo.courseId === courseId) : seed_1.learningOutcomes;
    res.json({ success: true, data: filtered });
});
// ============================================================
// SKILLS
// ============================================================
router.get('/skills', (req, res) => {
    const { source, trend, category } = req.query;
    let filtered = seed_1.skills;
    if (source)
        filtered = filtered.filter(s => s.source === source);
    if (trend)
        filtered = filtered.filter(s => s.trend === trend);
    if (category)
        filtered = filtered.filter(s => s.category === category);
    res.json({ success: true, data: filtered });
});
router.get('/skills/:id', (req, res) => {
    const id = String(req.params.id);
    const skill = seed_1.skills.find(s => s.id === id);
    if (!skill)
        return res.status(404).json({ success: false, error: 'Skill not found' });
    const relatedEvidence = seed_1.evidenceRecords.filter(e => e.skillId === id);
    const aliases = seed_1.skillAliases.filter(a => a.skillId === id);
    const prereqs = seed_1.skillDependencies.filter(d => d.dependentSkillId === id);
    const enables = seed_1.skillDependencies.filter(d => d.prerequisiteSkillId === id);
    const roleIds = seed_1.jobRoles.filter(r => r.requiredSkillIds.includes(id)).map(r => r.id);
    const coverage = seed_1.coverageQualities.find(q => q.skillId === id);
    res.json({
        success: true,
        data: { skill, evidence: relatedEvidence, aliases, prerequisites: prereqs, enables, affectedRoles: roleIds, coverageQuality: coverage }
    });
});
router.get('/skill-aliases', (_req, res) => {
    res.json({ success: true, data: seed_1.skillAliases });
});
// ============================================================
// SKILL MAPPINGS
// ============================================================
router.get('/mappings', (req, res) => {
    const { matchType } = req.query;
    const filtered = matchType ? seed_1.skillMappings.filter(m => m.matchType === matchType) : seed_1.skillMappings;
    res.json({ success: true, data: filtered });
});
// ============================================================
// GAP ANALYSIS
// ============================================================
router.get('/gaps', (req, res) => {
    const { severity, minGap } = req.query;
    let gaps = (0, gapAnalysisEngine_1.computeGapSummaries)();
    if (severity)
        gaps = gaps.filter(g => g.severity === severity);
    if (minGap)
        gaps = gaps.filter(g => g.gapScore >= Number(minGap));
    res.json({ success: true, data: gaps });
});
// ============================================================
// EVIDENCE
// ============================================================
router.get('/evidence', (req, res) => {
    const { skillId, sourceId, role, minConfidence, freshnessCategory } = req.query;
    let filtered = seed_1.evidenceRecords;
    if (skillId)
        filtered = filtered.filter(e => e.skillId === skillId);
    if (sourceId)
        filtered = filtered.filter(e => e.sourceId === sourceId);
    if (role)
        filtered = filtered.filter(e => e.role?.toLowerCase().includes(String(role).toLowerCase()));
    if (minConfidence)
        filtered = filtered.filter(e => e.confidence >= Number(minConfidence));
    if (freshnessCategory)
        filtered = filtered.filter(e => e.freshnessCategory === freshnessCategory);
    // Enrich with source info
    const enriched = filtered.map(e => {
        const source = [...seed_1.industrySources, ...seed_1.jobDescriptions.map(j => ({ ...j, type: 'job-description', name: `${j.title} @ ${j.company}` }))].find((s) => s.id === e.sourceId);
        return { ...e, sourceName: source?.name || e.sourceId };
    });
    res.json({ success: true, data: enriched });
});
router.get('/evidence-conflicts', (_req, res) => {
    res.json({ success: true, data: seed_1.evidenceConflicts });
});
// ============================================================
// INDUSTRY DATA
// ============================================================
router.get('/industry-sources', (_req, res) => {
    res.json({ success: true, data: seed_1.industrySources });
});
router.get('/job-descriptions', (req, res) => {
    const { domain, seniorityLevel } = req.query;
    let filtered = seed_1.jobDescriptions;
    if (domain)
        filtered = filtered.filter(j => j.domain.toLowerCase().includes(String(domain).toLowerCase()));
    if (seniorityLevel)
        filtered = filtered.filter(j => j.seniorityLevel === seniorityLevel);
    res.json({ success: true, data: filtered });
});
router.get('/industry-reports', (_req, res) => {
    res.json({ success: true, data: seed_1.industryReports });
});
// ============================================================
// CAPABILITIES
// ============================================================
router.get('/capabilities', (_req, res) => {
    const enriched = seed_1.capabilities.map(cap => {
        const requiredSkills = seed_1.skills.filter(s => cap.requiredSkillIds.includes(s.id));
        const missingSkills = seed_1.skills.filter(s => cap.missingSkillIds.includes(s.id));
        const roles = seed_1.jobRoles.filter(r => cap.jobRoleIds.includes(r.id));
        return { ...cap, requiredSkills, missingSkills, roles };
    });
    res.json({ success: true, data: enriched });
});
router.get('/job-roles', (_req, res) => {
    res.json({ success: true, data: seed_1.jobRoles });
});
// ============================================================
// DEPENDENCIES
// ============================================================
router.get('/dependencies', (req, res) => {
    const { skillId, type } = req.query;
    let filtered = seed_1.skillDependencies;
    if (skillId)
        filtered = filtered.filter(d => d.prerequisiteSkillId === skillId || d.dependentSkillId === skillId);
    if (type)
        filtered = filtered.filter(d => d.dependencyType === type);
    res.json({ success: true, data: filtered });
});
// ============================================================
// TRENDS / HALF-LIFE
// ============================================================
router.get('/trends', (_req, res) => {
    const trends = seed_1.skills.map(s => ({
        skillId: s.id,
        skillName: s.name,
        trend: s.trend,
        halfLife: s.halfLife,
        halfLifeYears: s.halfLifeYears,
        industryDemand: s.industryDemand,
        curriculumCoverage: s.curriculumCoverage,
        gapScore: s.gapScore,
        isEstimate: true
    }));
    res.json({ success: true, data: trends });
});
// ============================================================
// CURRICULUM HEALTH
// ============================================================
router.get('/health', (_req, res) => {
    const gaps = (0, gapAnalysisEngine_1.computeGapSummaries)();
    const healthMetrics = {
        overallScore: 61,
        isDemo: true,
        dimensions: [
            { name: 'Coverage Breadth', score: 72, description: 'Percentage of industry-required skills with any curriculum presence', trend: 'stable' },
            { name: 'Coverage Depth', score: 55, description: 'Average depth of skill coverage across courses', trend: 'declining' },
            { name: 'Practical Exposure', score: 48, description: 'Percentage of skills with hands-on lab or project exposure', trend: 'stable' },
            { name: 'Industry Alignment', score: 58, description: 'Overall alignment between curriculum and current industry demand', trend: 'declining' },
            { name: 'Evidence Quality', score: 87, description: 'Confidence and freshness of supporting evidence', trend: 'growing' },
            { name: 'Emerging Skill Coverage', score: 32, description: 'Coverage of skills with growing industry trend', trend: 'declining' },
            { name: 'Assessment Quality', score: 61, description: 'Quality and relevance of skill assessments', trend: 'stable' },
        ],
        criticalIssues: gaps.filter(g => g.severity === 'critical').map(g => g.skillName),
        strengths: seed_1.skills.filter(s => s.curriculumCoverage >= 70).map(s => s.name),
        coverageQualities: seed_1.coverageQualities
    };
    res.json({ success: true, data: healthMetrics });
});
// ============================================================
// OBSOLESCENCE
// ============================================================
router.get('/obsolescence', (_req, res) => {
    const obsolete = seed_1.skills
        .filter(s => s.trend === 'declining' && s.curriculumCoverage > 25)
        .map(s => ({
        skillId: s.id,
        skillName: s.name,
        curriculumCoverage: s.curriculumCoverage,
        industryDemand: s.industryDemand,
        trend: s.trend,
        gapScore: s.gapScore,
        halfLife: s.halfLife,
        halfLifeYears: s.halfLifeYears,
        recommendation: 'Human review recommended. Consider whether curriculum time could be reallocated.',
        reviewRequired: true,
        isDemo: true
    }));
    res.json({ success: true, data: obsolete });
});
// ============================================================
// CONTRADICTIONS
// ============================================================
router.get('/contradictions', (_req, res) => {
    const contradictions = [
        {
            id: 'con1',
            findingId: 'fi8',
            courseId: 'co7',
            courseName: 'Web Application Security',
            learningOutcomeId: 'lo10',
            learningOutcomeText: 'Students will apply security tools to investigate web application vulnerabilities.',
            curriculumPracticalPercent: 40,
            curriculumTheoryPercent: 60,
            industryPracticalExpectation: 70,
            mismatchSeverity: 'medium',
            confidence: 0.72,
            skillIds: ['sk13', 'sk16'],
            description: 'The stated learning outcome requires tool application and practical investigation, but the course delivery is 60% theory-heavy. Industry expects 70%+ practical exposure for web security skills.',
            isDemo: true
        },
        {
            id: 'con2',
            findingId: null,
            courseId: 'co6',
            courseName: 'Cryptography & PKI',
            learningOutcomeId: 'lo9',
            learningOutcomeText: 'Students will implement cryptographic algorithms and manage public key infrastructure.',
            curriculumPracticalPercent: 25,
            curriculumTheoryPercent: 75,
            industryPracticalExpectation: 50,
            mismatchSeverity: 'low',
            confidence: 0.65,
            skillIds: ['sk12'],
            description: 'Cryptography learning outcome specifies implementation but lab-time is below industry expectations. Theory-heavy delivery may not build practical key management skills.',
            isDemo: true
        }
    ];
    res.json({ success: true, data: contradictions });
});
// ============================================================
// VOCABULARY DRIFT
// ============================================================
router.get('/vocabulary-drift', (_req, res) => {
    res.json({ success: true, data: seed_1.vocabularyDrift });
});
// ============================================================
// BOTTLENECKS
// ============================================================
router.get('/bottlenecks', (_req, res) => {
    const bottleneckSkills = ['sk2', 'sk1', 'sk15', 'sk3']; // From dependency analysis
    const bottlenecks = bottleneckSkills.map(skillId => {
        const skill = seed_1.skills.find(s => s.id === skillId);
        if (!skill)
            return null;
        const downstream = seed_1.skillDependencies
            .filter(d => d.prerequisiteSkillId === skillId)
            .map(d => {
            const depSkill = seed_1.skills.find(s => s.id === d.dependentSkillId);
            return { skillId: d.dependentSkillId, skillName: depSkill?.name || d.dependentSkillId, dependencyType: d.dependencyType, strength: d.strength };
        });
        const affectedCapabilities = seed_1.capabilities
            .filter(c => c.requiredSkillIds.includes(skillId))
            .map(c => c.name);
        const affectedRoles = seed_1.jobRoles
            .filter(r => r.requiredSkillIds.includes(skillId))
            .map(r => r.title);
        const impactScore = downstream.length * 20 + affectedRoles.length * 10;
        return {
            skillId,
            skillName: skill.name,
            curriculumCoverage: skill.curriculumCoverage,
            industryDemand: skill.industryDemand,
            downstreamSkills: downstream,
            affectedCapabilities,
            affectedRoles,
            impactScore: Math.min(100, impactScore),
            severity: impactScore >= 80 ? 'high' : impactScore >= 50 ? 'medium' : 'low',
            isDemo: true
        };
    }).filter(Boolean);
    res.json({ success: true, data: bottlenecks });
});
// ============================================================
// DEAD-END SKILLS
// ============================================================
router.get('/dead-ends', (_req, res) => {
    const deadEnds = seed_1.skills
        .filter(s => {
        const rolesConnected = seed_1.jobRoles.filter(r => r.requiredSkillIds.includes(s.id)).length;
        const capConnected = seed_1.capabilities.filter(c => c.requiredSkillIds.includes(s.id)).length;
        return s.industryDemand < 30 && s.curriculumCoverage > 20 && rolesConnected === 0 && capConnected === 0;
    })
        .map(s => ({
        skillId: s.id,
        skillName: s.name,
        curriculumCoverage: s.curriculumCoverage,
        industryDemand: s.industryDemand,
        connectedRoles: 0,
        connectedCapabilities: 0,
        trend: s.trend,
        recommendation: 'Human review recommended. Not a candidate for automatic removal.',
        isDemo: true
    }));
    res.json({ success: true, data: deadEnds });
});
// ============================================================
// ONTOLOGY (for graph)
// ============================================================
router.get('/ontology', (_req, res) => {
    const nodes = [
        ...seed_1.skills.map(s => ({
            id: s.id,
            type: 'skill',
            label: s.name,
            data: {
                category: s.category,
                domain: s.domain,
                industryDemand: s.industryDemand,
                curriculumCoverage: s.curriculumCoverage,
                gapScore: Math.max(0, s.industryDemand - s.curriculumCoverage),
                trend: s.trend,
                source: s.source,
                inferred: s.inferred
            }
        })),
        ...seed_1.capabilities.map(c => ({
            id: c.id,
            type: 'capability',
            label: c.name,
            data: { coverageScore: c.coverageScore }
        })),
        ...seed_1.jobRoles.map(r => ({
            id: r.id,
            type: 'jobRole',
            label: r.title,
            data: { domain: r.domain, demandScore: r.demandScore }
        })),
        ...seed_1.courses.map(c => ({
            id: c.id,
            type: 'course',
            label: `${c.code}: ${c.name}`,
            data: { credits: c.credits, semester: c.semester }
        }))
    ];
    const edges = [
        ...seed_1.skillDependencies.map(d => ({
            id: d.id,
            source: d.prerequisiteSkillId,
            target: d.dependentSkillId,
            type: d.dependencyType,
            strength: d.strength
        })),
        ...seed_1.capabilities.map(c => c.requiredSkillIds.map(skillId => ({
            id: `${c.id}-${skillId}`,
            source: skillId,
            target: c.id,
            type: 'required-by',
            strength: 'strong'
        }))).flat(),
        ...seed_1.jobRoles.map(r => r.requiredSkillIds.map(skillId => ({
            id: `${r.id}-${skillId}`,
            source: skillId,
            target: r.id,
            type: 'used-by',
            strength: 'strong'
        }))).flat(),
        ...seed_1.courses.map(c => c.skillIds.map(skillId => ({
            id: `${c.id}-${skillId}`,
            source: c.id,
            target: skillId,
            type: 'teaches',
            strength: 'moderate'
        }))).flat()
    ];
    res.json({ success: true, data: { nodes, edges } });
});
// ============================================================
// COVERAGE QUALITY
// ============================================================
router.get('/coverage-quality', (_req, res) => {
    const enriched = seed_1.coverageQualities.map(q => {
        const skill = seed_1.skills.find(s => s.id === q.skillId);
        return { ...q, skillName: skill?.name || q.skillId, isDemo: true };
    });
    res.json({ success: true, data: enriched });
});
// ============================================================
// MINIMUM CHANGE OPTIMIZATION
// ============================================================
router.get('/minimum-change', (_req, res) => {
    const allGaps = (0, gapAnalysisEngine_1.computeGapSummaries)().filter(g => g.gapScore > 20);
    const optimizationResult = {
        totalGaps: allGaps.length,
        priorityChanges: [
            { skillId: 'sk2', skillName: 'Linux', currentCoverage: 65, targetCoverage: 85, estimatedGapsAddressed: 5, rationale: 'Linux is a prerequisite for Docker, Kubernetes, Cloud Security, Security Automation, and DevSecOps' },
            { skillId: 'sk3', skillName: 'SIEM', currentCoverage: 8, targetCoverage: 70, estimatedGapsAddressed: 4, rationale: 'SIEM is central to SOC operations, threat detection, and threat intelligence workflows' },
            { skillId: 'sk4', skillName: 'Cloud Security', currentCoverage: 22, targetCoverage: 70, estimatedGapsAddressed: 3, rationale: 'Cloud security addresses gaps in cloud engineer, DevSecOps, and security architect roles' },
        ],
        estimatedTotalGapsAddressed: 9,
        estimatedAlignmentImprovement: 18,
        isOptimizationEstimate: true,
        isDemo: true,
        notes: 'This is an optimization recommendation, not a guaranteed outcome. Human review required before implementation.'
    };
    res.json({ success: true, data: optimizationResult });
});
// ============================================================
// SIMULATIONS
// ============================================================
router.post('/simulations', (req, res) => {
    const { name, description, skillImprovements, createdBy } = req.body;
    if (!skillImprovements || !Array.isArray(skillImprovements) || skillImprovements.length === 0) {
        return res.status(400).json({ success: false, error: 'skillImprovements array is required and must not be empty.' });
    }
    const invalidImprovements = skillImprovements.filter((i) => !i.skillId || typeof i.newCoverage !== 'number' || i.newCoverage < 0 || i.newCoverage > 100);
    if (invalidImprovements.length > 0) {
        return res.status(400).json({ success: false, error: 'Each skillImprovement must have skillId and newCoverage (0-100).' });
    }
    const simulation = (0, simulationEngine_1.runSimulation)({ name: name || 'Unnamed Simulation', description: description || '', skillImprovements, createdBy: createdBy || 'u1' });
    addAuditEvent({
        entityType: 'simulation',
        entityId: simulation.id,
        action: 'SIMULATION_RUN',
        actorId: createdBy || 'u1',
        actorName: 'Dr. Sarah Chen',
        notes: `Simulation "${simulation.name}" run with ${skillImprovements.length} skill improvements. Projected alignment: ${simulation.projectedAlignment}%`,
        timestamp: new Date().toISOString()
    });
    res.status(201).json({ success: true, data: simulation });
});
router.get('/simulations', (_req, res) => {
    res.json({ success: true, data: (0, simulationEngine_1.getSimulations)() });
});
router.get('/simulations/:id', (req, res) => {
    const id = String(req.params.id);
    const sim = (0, simulationEngine_1.getSimulationById)(id);
    if (!sim)
        return res.status(404).json({ success: false, error: 'Simulation not found' });
    res.json({ success: true, data: sim });
});
// ============================================================
// FINDINGS
// ============================================================
router.get('/findings', (req, res) => {
    const { type, severity, status } = req.query;
    let filtered = seed_1.findings;
    if (type)
        filtered = filtered.filter(f => f.type === type);
    if (severity)
        filtered = filtered.filter(f => f.severity === severity);
    if (status)
        filtered = filtered.filter(f => f.status === status);
    res.json({ success: true, data: filtered });
});
router.get('/findings/:id', (req, res) => {
    const finding = seed_1.findings.find(f => f.id === req.params.id);
    if (!finding)
        return res.status(404).json({ success: false, error: 'Finding not found' });
    const evidence = seed_1.evidenceRecords.filter(e => finding.evidenceIds.includes(e.id));
    const relatedSkills = seed_1.skills.filter(s => finding.skillIds.includes(s.id));
    res.json({ success: true, data: { finding, evidence, relatedSkills } });
});
// ============================================================
// REVIEWS
// ============================================================
router.get('/reviews', (req, res) => {
    const { status } = req.query;
    let filtered = reviewStore;
    if (status)
        filtered = filtered.filter(r => r.action === status);
    const enriched = filtered.map(r => {
        const finding = seed_1.findings.find(f => f.id === r.findingId);
        return { ...r, findingTitle: finding?.title, findingSeverity: finding?.severity };
    });
    res.json({ success: true, data: enriched });
});
router.post('/reviews', (req, res) => {
    const { findingId, reviewerId, reviewerName, action, notes, priority } = req.body;
    if (!findingId || !action) {
        return res.status(400).json({ success: false, error: 'findingId and action are required.' });
    }
    const validActions = ['accepted', 'investigating', 'deferred', 'rejected'];
    if (!validActions.includes(action)) {
        return res.status(400).json({ success: false, error: `action must be one of: ${validActions.join(', ')}` });
    }
    const finding = seed_1.findings.find(f => f.id === findingId);
    if (!finding)
        return res.status(404).json({ success: false, error: 'Finding not found' });
    const review = {
        id: (0, uuid_1.v4)(),
        findingId,
        reviewerId: reviewerId || 'u1',
        reviewerName: reviewerName || 'Dr. Sarah Chen',
        action,
        notes: notes || '',
        timestamp: new Date().toISOString(),
        priority: priority || 'medium'
    };
    reviewStore.push(review);
    finding.status = action === 'accepted' ? 'accepted' : action === 'investigating' ? 'investigating' : action === 'deferred' ? 'deferred' : 'pending';
    addAuditEvent({
        entityType: 'review',
        entityId: review.id,
        action: 'DECISION_RECORDED',
        actorId: review.reviewerId,
        actorName: review.reviewerName,
        after: { action, notes, findingId },
        notes: `Review decision recorded for finding: ${finding.title}`,
        timestamp: new Date().toISOString()
    });
    res.status(201).json({ success: true, data: review });
});
// ============================================================
// AUDIT TRAIL
// ============================================================
router.get('/audit', (req, res) => {
    const { entityType, actorId } = req.query;
    let filtered = auditStore;
    if (entityType)
        filtered = filtered.filter(a => a.entityType === entityType);
    if (actorId)
        filtered = filtered.filter(a => a.actorId === actorId);
    res.json({ success: true, data: filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()) });
});
// ============================================================
// REPORTS
// ============================================================
router.get('/reports', (_req, res) => {
    const gaps = (0, gapAnalysisEngine_1.computeGapSummaries)();
    const stats = (0, gapAnalysisEngine_1.getDashboardStats)();
    const report = {
        generatedAt: new Date().toISOString(),
        isDemo: true,
        institution: seed_1.institutions[0].name,
        curriculum: seed_1.curricula[0].name,
        programYear: seed_1.curricula[0].year,
        executiveSummary: {
            overallAlignment: stats.overallAlignment,
            curriculumHealth: stats.curriculumHealth,
            totalSkillsAnalyzed: stats.totalSkills,
            criticalGaps: stats.criticalGaps,
            totalFindings: stats.totalFindings,
            pendingReviews: stats.pendingReviews,
            summary: `The ${seed_1.curricula[0].name} program demonstrates moderate alignment (${stats.overallAlignment}%) with current industry requirements. Critical gaps exist in SIEM, DevSecOps, Cloud Security, and Security Automation — all high-demand skills in modern cybersecurity roles. The curriculum shows strong coverage in foundational areas (Networking, Cryptography, Python) but requires strategic enhancement in emerging operational skill areas.`
        },
        majorGaps: gaps.filter(g => g.severity === 'critical' || g.severity === 'high').slice(0, 8),
        strongSkills: seed_1.skills.filter(s => s.curriculumCoverage >= 70 && s.industryDemand >= 60).map(s => ({ name: s.name, coverage: s.curriculumCoverage, demand: s.industryDemand })),
        emergingSkills: seed_1.skills.filter(s => s.trend === 'growing' && s.industryDemand >= 70).map(s => ({ name: s.name, trend: s.trend, demand: s.industryDemand, coverage: s.curriculumCoverage })),
        potentialObsolescence: seed_1.skills.filter(s => s.trend === 'declining' && s.curriculumCoverage > 25).map(s => ({ name: s.name, coverage: s.curriculumCoverage, demand: s.industryDemand })),
        findings: seed_1.findings.map(f => ({ id: f.id, title: f.title, severity: f.severity, type: f.type, status: f.status })),
        reviewDecisions: reviewStore,
        recommendations: [
            'Introduce dedicated SIEM lab course with hands-on Splunk or QRadar training',
            'Add DevSecOps module covering CI/CD security and container security',
            'Elevate Cloud Security from elective to core requirement',
            'Strengthen Linux with advanced container and hardening topics',
            'Add Threat Intelligence module to Security Operations course',
        ]
    };
    res.json({ success: true, data: report });
});
exports.default = router;
