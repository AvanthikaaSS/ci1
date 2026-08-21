/**
 * Simulation Engine — Projects curriculum-industry alignment changes
 * based on hypothetical skill coverage improvements.
 * All results are labeled PROJECTED, not guaranteed.
 */

import { v4 as uuidv4 } from 'uuid';
import { Simulation } from '../../models/types';
import { skills, skillDependencies, capabilities, jobRoles } from '../../data/seed';
import { simulations as seedSimulations } from '../../data/seed';

const simulationsStore: Simulation[] = [...seedSimulations];

export interface SimulationRequest {
  name: string;
  description: string;
  skillImprovements: { skillId: string; newCoverage: number }[];
  createdBy: string;
}

export function runSimulation(request: SimulationRequest): Simulation {
  const { skillImprovements } = request;

  // Current alignment baseline
  const skillsWithDemand = skills.filter(s => s.industryDemand > 0);
  const totalWeight = skillsWithDemand.reduce((sum, s) => sum + s.industryDemand / 100, 0);
  const currentWeightedSum = skillsWithDemand.reduce((sum, s) => {
    return sum + (s.curriculumCoverage / 100) * (s.industryDemand / 100);
  }, 0);
  const currentAlignment = Math.round((currentWeightedSum / totalWeight) * 100);

  // Build improvement map
  const improvementMap = new Map(skillImprovements.map(i => [i.skillId, i.newCoverage]));

  // Compute ripple effects from skill dependencies
  const rippleEffects: { skillId: string; impact: string; strength: number }[] = [];
  skillImprovements.forEach(({ skillId }) => {
    const skill = skills.find(s => s.id === skillId);
    if (!skill) return;

    // Find downstream skills that benefit
    const downstreamDeps = skillDependencies.filter(d => d.prerequisiteSkillId === skillId);
    downstreamDeps.forEach(dep => {
      const depSkill = skills.find(s => s.id === dep.dependentSkillId);
      if (!depSkill) return;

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
      ? improvementMap.get(s.id)! / 100
      : s.curriculumCoverage / 100;
    return sum + projectedCoverage * (s.industryDemand / 100);
  }, 0);
  const projectedAlignment = Math.min(100, Math.round((projectedWeightedSum / totalWeight) * 100));

  // Find affected capabilities
  const affectedCapabilities = capabilities
    .filter(cap => skillImprovements.some(i => cap.requiredSkillIds.includes(i.skillId) || cap.missingSkillIds.includes(i.skillId)))
    .map(c => c.id);

  // Find affected roles
  const affectedRolesSet = new Set<string>();
  skillImprovements.forEach(({ skillId }) => {
    jobRoles
      .filter(r => r.requiredSkillIds.includes(skillId))
      .forEach(r => affectedRolesSet.add(r.title));
  });

  const simulation: Simulation = {
    id: uuidv4(),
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

export function getSimulations(): Simulation[] {
  return simulationsStore;
}

export function getSimulationById(id: string): Simulation | undefined {
  return simulationsStore.find(s => s.id === id);
}
