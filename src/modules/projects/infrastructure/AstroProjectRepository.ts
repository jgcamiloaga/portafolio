import { getCollection } from 'astro:content';
import {
  DEFAULT_LOCALE,
  getDictionary,
  type Locale,
} from '../../../shared/i18n/index.ts';
import type { Project, ProjectRepository } from '../domain/Project';

interface LocalizedProjectCopy {
  title: string;
  description: string;
  alt: string;
}

export class AstroProjectRepository implements ProjectRepository {
  async findAll(locale: Locale = DEFAULT_LOCALE): Promise<Project[]> {
    const entries = await getCollection('projects');
    const localizedItems: Record<string, LocalizedProjectCopy> =
      getDictionary(locale).projects.items;

    return entries
      .map((entry) => {
        const key = entry.id.replace(/\.md$/, '');
        const translation = localizedItems[key];

        return {
          id: entry.id,
          title: translation?.title ?? entry.data.title,
          description: translation?.description ?? entry.data.description,
          image: entry.data.image,
          alt: translation?.alt ?? entry.data.alt,
          repository: entry.data.repository,
          order: entry.data.order,
        };
      })
      .sort((a, b) => a.order - b.order);
  }
}
