import { getCollection } from 'astro:content';
import type { Skill, SkillRepository } from '../domain/Skill';

export class AstroSkillRepository implements SkillRepository {
  async findAll(): Promise<Skill[]> {
    const entries = await getCollection('skills');

    return entries
      .map((entry) => ({
        id: entry.id,
        name: entry.data.name,
        icon: entry.data.icon,
        level: entry.data.level,
        order: entry.data.order,
      }))
      .sort((a, b) => a.order - b.order);
  }
}
