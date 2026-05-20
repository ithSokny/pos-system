import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'docStatusExpired' })
export class DocStatusExpired implements PipeTransform {
  transform(time: any, dateFormat: any, lang: any): any {
    if (!time) return null;

    const date = time instanceof Date ? time : new Date(time);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    date.setHours(0, 0, 0, 0);

    const diff = date.getTime() - today.getTime();
    const days = Math.ceil(diff / 86400000);

    if (days < 0) {
      const overDays = Math.abs(days);
      return {
        text: lang === 'en'
          ? `Over ${overDays} Days`
          : `លើស ${overDays} ថ្ងៃ`,
        type: 'over'
      };
    }

    if (days > 0) {
      return {
        text: lang === 'en'
          ? `In ${days} Days`
          : `ក្នុង ${days} ថ្ងៃ`,
        type: 'future'
      };
    }

    return {
      text: lang === 'en'
        ? `Today`
        : `ថ្ងៃនេះ`,
      type: 'today'
    };
  }
}
