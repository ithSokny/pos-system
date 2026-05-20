import { Pipe, PipeTransform } from '@angular/core';
// import { CurrencyService } from '../../pages/currency/currency.service';

@Pipe({
  name: 'currencySymbolFormat',
  pure: true,
})
export class CurrencySymbolFormatPipe implements PipeTransform {
  // constructor(private currencyService: CurrencyService) {}

  transform(value: number | null | undefined): string {
    if (value == null) return '';

    // const currency = this.currencyService.currencies?.find(
    //   (e) => e.id === value,
    // );

    // return currency?.symbol ?? '';
    return '';
  }
}
