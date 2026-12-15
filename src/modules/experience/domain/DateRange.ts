export class DateRange {
  readonly startDate: Date;
  readonly endDate?: Date;

  constructor(startDate: Date, endDate?: Date) {
    if (Number.isNaN(startDate.getTime())) {
      throw new Error('La fecha de inicio no es válida.');
    }

    if (endDate !== undefined) {
      if (Number.isNaN(endDate.getTime())) {
        throw new Error('La fecha de fin no es válida.');
      }
      if (endDate.getTime() < startDate.getTime()) {
        throw new Error('La fecha de fin no puede ser anterior a la fecha de inicio.');
      }
    }

    this.startDate = new Date(startDate.getTime());
    this.endDate = endDate ? new Date(endDate.getTime()) : undefined;
  }

  isCurrent(): boolean {
    return this.endDate === undefined;
  }

  format(locale = 'es-ES', presentLabel = 'Presente'): string {
    const formatOptions: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'short',
    };
    const start = this.startDate.toLocaleDateString(locale, formatOptions);
    const end = this.endDate
      ? this.endDate.toLocaleDateString(locale, formatOptions)
      : presentLabel;

    return `${start} - ${end}`;
  }

  compareDesc(other: DateRange): number {
    if (this.isCurrent() !== other.isCurrent()) {
      return this.isCurrent() ? -1 : 1;
    }

    if (this.endDate && other.endDate) {
      const endDiff = other.endDate.getTime() - this.endDate.getTime();
      if (endDiff !== 0) {
        return endDiff;
      }
    }

    return other.startDate.getTime() - this.startDate.getTime();
  }
}
