"use strict";
/**
 * Simulation Engine — Projects curriculum-industry alignment changes
 * based on hypothetical skill coverage improvements.
 * All results are labeled PROJECTED, not guaranteed.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.runSimulation = runSimulation;
exports.getSimulations = getSimulations;
exports.getSimulationById = getSimulationById;
const uuid_1 = require("uuid");
const seed_1 = require("../../data/seed");
const seed_2 = require("../../data/seed");
const simulationsStore = [...seed_2.simulations];
function runSimulation(request) {
    const { skillImprovements } = request;
    // Current alignment baseline
    const skillsWithDemand = seed_1.skills.filter(s => s.industryDemand > 0);
    const totalWeight = skillsWithDemand.reduce((sum, s) => sum + s.industryDemand / 100, 0);
    const currentWeightedSum = skillsWithDemand.reduce((sum, s) => {
        return sum + (s.curriculumCoverage / 100) * (s.industryDemand / 100);
    }, 0);
    const currentAlignment = Math.round((currentWeightedSum / totalWeight) * 100);
    // Build improvement map
    const improvementMap = new Map(skillImprovements.map(i => [i.skillId, i.newCoverage]));
    // Compute ripple effects from skill dependencies
    const rippleEffects = [];
    skillImprovements.forEach(({ skillId }) => {
        const skill = seed_1.skills.find(s => s.id === skillId);
        if (!skill)
            return;
        // Find downstream skills that benefit
        const downstreamDeps = seed_1.skillDependencies.filter(d => d.prerequisiteSkillId === skillId);
        downstreamDeps.forEach(dep => {
            const depSkill = seed_1.skills.find(s => s.id === dep.dependentSkillId);
            if (!depSkill)
                return;
            const strengthMultiplier = dep.strength === 'strong' ? 0.7 : dep.strength === 'moderate' ? 0.5 : 0.3;
            const improvement = improvementMap.get(skillId) || skill.curriculumCoverage;
            const currentCoverage = skill.curriculumCoverage;
            const improvementDelta = improvement - currentCoverage;
            const rippleImprovementEstimate = improvementDelta * strengthMultiplier;
            if (rippleImprovementEstimate > 5) {
                rippleEffects.push({
                    skillId: dep.dependentSkillId,
                    impact: `${depSkill.name} coverage may improve by ~${Math.round(rippleImprovementEstimate)}% due to stronger ${skill.name} foundation`,
                    strength: strengthMultiplier
                });
                // Add ripple to improvementMap if not already targeted
                if (!improvementMap.has(dep.dependentSkillId)) {
                    const currentDepCoverage = depSkill.curriculumCoverage;
                    improvementMap.set(dep.dependentSkillId, Math.min(100, currentDepCoverage + rippleImprovementEstimate));
                }
            }
        });
    });
    // Projected alignment with improvements
    const projectedWeightedSum = skillsWithDemand.reduce((sum, s) => {
        const projectedCoverage = improvementMap.has(s.id)
            ? improvementMap.get(s.id) / 100
            : s.curriculumCoverage / 100;
        return sum + projectedCoverage * (s.industryDemand / 100);
    }, 0);
    const projectedAlignment = Math.min(100, Math.round((projectedWeightedSum / totalWeight) * 100));
    // Find affected capabilities
    const affectedCapabilities = seed_1.capabilities
        .filter(cap => skillImprovements.some(i => cap.requiredSkillIds.includes(i.skillId) || cap.missingSkillIds.includes(i.skillId)))
        .map(c => c.id);
    // Find affected roles
    const affectedRolesSet = new Set();
    skillImprovements.forEach(({ skillId }) => {
        seed_1.jobRoles
            .filter(r => r.requiredSkillIds.includes(skillId))
            .forEach(r => affectedRolesSet.add(r.title));
    });
    const simulation = {
        id: (0, uuid_1.v4)(),
        name: request.name,
        description: request.description,
        skillImprovements,
        currentAlignment,
        projectedAlignment,
        alignmentChange: projectedAlignment - currentAlignment,
        affectedCapabilities,
        affectedRoles: Array.from(affectedRolesSet),
        rippleEffects,
        isProjected: true,
        status: 'completed',
        createdAt: new Date().toISOString(),
        createdBy: request.createdBy
    };
    simulationsStore.push(simulation);
    return simulation;
}
function getSimulations() {
    return simulationsStore;
}
function getSimulationById(id) {
    return simulationsStore.find(s => s.id === id);
}
