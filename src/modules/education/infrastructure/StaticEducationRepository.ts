import {
  DEFAULT_LOCALE,
  getDictionary,
  type Locale,
} from "../../../shared/i18n/index.ts";
import type { Education, EducationRepository } from "../domain/Education.ts";

export class StaticEducationRepository implements EducationRepository {
  findAll(locale: Locale = DEFAULT_LOCALE): Education[] {
    const items = getDictionary(locale).education.items;

    return [
      {
        year: "2022 - 2027",
        title: items.utp.title,
        school: items.utp.school,
        description: items.utp.description,
        delay: "delay-1",
      },
      {
        year: "2024",
        title: items.alura.title,
        school: items.alura.school,
        description: items.alura.description,
        delay: "delay-2",
      },
    ];
  }
}
