import type { ImageMetadata } from 'astro';
import type { Locale } from '../../../shared/i18n/index.ts';

export interface Project {
  id: string;
  title: string;
  description: string;
  image: ImageMetadata;
  alt: string;
  repository: string;
  order: number;
}

export interface ProjectRepository {
  findAll(locale?: Locale): Promise<Project[]>;
}
