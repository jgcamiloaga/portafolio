import { getCollection } from 'astro:content';
import {
  DEFAULT_LOCALE,
  getDictionary,
  type Locale,
} from '../../../shared/i18n/index.ts';
import { DateRange } from '../domain/DateRange';
import type { Experience, ExperienceRepository } from '../domain/Experience';

interface LocalizedExperienceCopy {
  role: string;
  description: string;
}

export class AstroExperienceRepository implements ExperienceRepository {
  async findAll(locale: Locale = DEFAULT_LOCALE): Promise<Experience[]> {
    const entries = await getCollection('experience');
    const localizedItems: Record<string, LocalizedExperienceCopy> =
      getDictionary(locale).experience.items;

    return entries
      .map((entry) => {
        const key = entry.id.replace(/\.md$/, '');
        const translation = localizedItems[key];

        return {
          id: entry.id,
          company: entry.data.company,
          role: translation?.role ?? entry.data.role,
          period: new DateRange(entry.data.startDate, entry.data.endDate),
          description: translation?.description ?? entry.data.description,
          skills: entry.data.skills,
          order: entry.data.order,
          body: entry.body,
          renderedHtml: entry.rendered?.html,
        };
      })
      .sort((a, b) => b.order - a.order || a.period.compareDesc(b.period));
  }
}
