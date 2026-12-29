import { Injectable } from '@angular/core';
import * as data from '../../data/portfolio.data';
import { Project, Skill, SkillCategory, Source } from '../../models/portfolio.models';

/** Read access to the content layer, plus derived views (related projects, skill groups). */
@Injectable({ providedIn: 'root' })
export class PortfolioService {
  readonly profile = data.profile;
  readonly socialLinks = data.socialLinks;
  readonly navItems = data.navItems;
  readonly skills = data.skills;
  readonly experiences = data.experiences;
  readonly projects = data.projects;
  readonly achievements = data.achievements;
  readonly education = data.education;
  readonly certifications = data.certifications;
  readonly trainings = data.trainings;

  readonly skillCategories: SkillCategory[] = [...new Set(data.skills.map((s) => s.category))];
  readonly projectCategories = [...new Set(data.projects.map((p) => p.category))];
  readonly projectTech = [...new Set(data.projects.flatMap((p) => p.tech))].sort((a, b) => a.localeCompare(b));

  source(key: string): Source | undefined {
    return data.sources[key];
  }

  project(slug: string): Project | undefined {
    return data.projects.find((p) => p.slug === slug);
  }

  featuredProjects(): Project[] {
    return data.projects.filter((p) => p.featured);
  }

  coreSkills(): Skill[] {
    return data.skills.filter((s) => s.core);
  }

  /** Same category first, then the most shared technologies. */
  relatedProjects(slug: string, limit = 2): Project[] {
    const current = this.project(slug);
    if (!current) return [];
    return data.projects
      .filter((p) => p.slug !== slug)
      .map((p) => ({
        p,
        score: (p.category === current.category ? 10 : 0) + p.tech.filter((t) => current.tech.includes(t)).length,
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((x) => x.p);
  }
}
