import type { ImageMetadata } from 'astro';

export interface Skill {
  id: string;
  name: string;
  icon: ImageMetadata;
  level: number;
  order: number;
}

export interface SkillRepository {
  findAll(): Promise<Skill[]>;
}
