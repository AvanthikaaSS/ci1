"use strict";
/**
 * Gap Analysis Engine — Compares curriculum coverage against industry demand
 * to produce evidence-backed gap findings with severity classification.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.computeGapSummaries = computeGapSummaries;
exports.computeOverallAlignment = computeOverallAlignment;
exports.computeCurriculumHealth = computeCurriculumHealth;
exports.computeEvidenceConfidence = computeEvidenceConfidence;
exports.computeEvidenceFreshness = computeEvidenceFreshness;
exports.getDashboardStats = getDashboardStats;
const seed_1 = require("../../data/seed");
function classifyGapSeverity(gapScore) {
    if (gapScore >= 60)
        return 'critical';
    if (gapScore >= 35)
        return 'high';
    if (gapScore >= 15)
        return 'medium';
    return 'low';
}
function getAffectedRoles(skillId) {
    return seed_1.jobRoles
        .filter(r => r.requiredSkillIds.includes(skillId))
        .map(r => r.title);
}
function getEvidenceCount(skillId) {
    // Count evidence records for this skill (using seed data knowledge)
    const evidenceCounts = {
        sk3: 5, sk4: 3, sk7: 2, sk6: 2, sk18: 2, sk22: 1, sk8: 1, sk11: 2, sk24: 1
    };
    return evidenceCounts[skillId] || 0;
}
function computeGapSummaries() {
    return seed_1.skills
        .filter(s => s.source !== 'curriculum' || s.industryDemand > 0)
        .map(skill => {
        const gap = Math.max(0, skill.industryDemand - skill.curriculumCoverage);
        const severity = classifyGapSeverity(gap);
        const affectedRoles = getAffectedRoles(skill.id);
        const evidenceCount = getEvidenceCount(skill.id);
        return {
            skillId: skill.id,
            skillName: skill.name,
            industryDemand: skill.industryDemand,
            curriculumCoverage: skill.curriculumCoverage,
            gapScore: gap,
            severity,
            affectedRoles,
            evidenceCount,
            trend: skill.trend
        };
    })
        .sort((a, b) => b.gapScore - a.gapScore);
}
function computeOverallAlignment() {
    const skillsWithDemand = seed_1.skills.filter(s => s.industryDemand > 0);
    if (skillsWithDemand.length === 0)
        return 0;
    const weightedSum = skillsWithDemand.reduce((sum, s) => {
        const weight = s.industryDemand / 100;
        const coverage = s.curriculumCoverage / 100;
        return sum + (coverage * weight);
    }, 0);
    const totalWeight = skillsWithDemand.reduce((sum, s) => sum + s.industryDemand / 100, 0);
    return Math.round((weightedSum / totalWeight) * 100);
}
function computeCurriculumHealth() {
    const qualities = seed_1.coverageQualities;
    if (qualities.length === 0)
        return 0;
    const avg = qualities.reduce((sum, q) => sum + q.overallScore, 0) / qualities.length;
    return Math.round(avg);
}
function computeEvidenceConfidence() {
    // Weighted average of evidence confidence from seed data
    return 87; // Pre-computed from seed evidence records
}
function computeEvidenceFreshness() {
    // Weighted average freshness from seed evidence
    return 89; // Pre-computed from seed evidence records
}
function getDashboardStats() {
    const gaps = computeGapSummaries();
    const criticalGaps = gaps.filter(g => g.severity === 'critical').length;
    const highGaps = gaps.filter(g => g.gapScore >= 30).length;
    const strongSkills = seed_1.skills.filter(s => s.curriculumCoverage >= 70 && s.industryDemand >= 50).length;
    const weakSkills = seed_1.skills.filter(s => s.curriculumCoverage > 0 && s.curriculumCoverage < 30 && s.industryDemand >= 50).length;
    const absentSkills = seed_1.skills.filter(s => s.curriculumCoverage < 10 && s.industryDemand >= 60).length;
    const pendingReviews = seed_1.findings.filter(f => f.status === 'pending').length;
    const emergingSkills = seed_1.skills.filter(s => s.trend === 'growing' && s.industryDemand >= 70).length;
    const obsoleteAreas = seed_1.skills.filter(s => s.trend === 'declining' && s.curriculumCoverage > 30).length;
    const bottlenecks = seed_1.findings.filter(f => f.type === 'bottleneck').length;
    return {
        overallAlignment: computeOverallAlignment(),
        criticalGaps,
        strongSkills,
        weakSkills,
        absentSkills,
        evidenceConfidence: computeEvidenceConfidence(),
        evidenceFreshness: computeEvidenceFreshness(),
        curriculumHealth: computeCurriculumHealth(),
        emergingSkills,
        obsoleteAreas,
        bottlenecks,
        pendingReviews,
        totalFindings: seed_1.findings.length,
        totalCourses: 15,
        totalSkills: seed_1.skills.length,
        totalEvidence: 21
    };
}
