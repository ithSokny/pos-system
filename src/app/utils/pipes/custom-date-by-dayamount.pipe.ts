import { Pipe, PipeTransform } from "@angular/core";
import { DatePipe } from "@angular/common";

@Pipe({ name: "customDateByDayAmount" })
export class CustomDateByDayAmountPipe implements PipeTransform {
  transform(
    value: any,
    format: string = "dd-MM-yyyy",
    dayAmount: number = 0,
    ...args: unknown[]
  ): unknown {
    if (!value) return "-";
    const date = new Date(value);
    date.setDate(date.getDate() + dayAmount);
    return new DatePipe("en-US").transform(date, format);
  }
}
