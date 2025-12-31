import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(customParseFormat);

export const parseTimezoneOffset = (timezoneStr: string): number => {
  // timezoneStr format example: "+08:00" or "-05:00"
  const sign = timezoneStr.startsWith('-') ? -1 : 1;
  const [hours, minutes] = timezoneStr.replace(/[+-]/, '').split(':').map(Number);
  return sign * (hours + (minutes / 60));
};

export const getUtcDateTime = (date: string, time: string, timezoneStr: string): string => {
  // Combine date and time
  const dateTimeStr = `${date}T${time}${timezoneStr}`;
  return dayjs(dateTimeStr).utc().format();
};
