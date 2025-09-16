import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";

dayjs.locale("en");
dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.extend(duration);
const localTimezone = dayjs.tz.guess(); // detecting local timezone

export function convertToLocal(utcDateTime: string) {
  if (dayjs.utc(utcDateTime, "DD-MM-YYYY").isValid()) {
    return dayjs.utc(utcDateTime, "DD-MM-YYYY").tz(localTimezone).format();
  } else {
    return dayjs.utc(utcDateTime, "YYYY-MM-DD").tz(localTimezone).format();
  }
}

export function convertToDatewithStd(utcDateTime: string) {
  return dayjs.utc(utcDateTime).tz(localTimezone).format("DD-MM-YYYY");
}

export function convertToLocalDate(utcDateTime: string | Date) {
  return dayjs
    .utc(utcDateTime)
    .locale("en")
    .tz(localTimezone)
    .format("DD MMM YYYY");
}

export function convertToDate(utcDateTime: string | undefined) {
  if (dayjs.utc(utcDateTime, "DD-MM-YYYY").isValid()) {
    return dayjs.utc(utcDateTime, "DD-MM-YYYY").format("YYYY-MM-DD");
  } else {
    return dayjs.utc(utcDateTime, "YYYY-MM-DD").format("DD-MM-YYYY");
  }
}

export function convertToDateAndTime(utcDateTime: string | undefined) {
  console.log(utcDateTime);
  if (dayjs.utc(utcDateTime, "DD-MM-YYYY hh:mm:ss a").isValid()) {
    return dayjs
      .utc(utcDateTime, "DD-MM-YYYY hh:mm:ss a")
      .format("YYYY-MM-DD HH:mm:ss");
  } else {
    return dayjs
      .utc(utcDateTime, "YYYY-MM-DD hh:mm:ss a")
      .format("DD-MM-YYYY HH:mm:ss");
  }
}

export function convertToDateAndTimewithSlash(utcDateTime: string | undefined) {
  if (dayjs.utc(utcDateTime, "DD-MM-YYYY hh:mm:ss a").isValid()) {
    return dayjs
      .utc(utcDateTime, "DD-MM-YYYY hh:mm:ss a")
      .tz(localTimezone)
      .format("DD/MM/YYYY hh:mm:ss a");
  } else {
    return dayjs
      .utc(utcDateTime, "YYYY-MM-DD hh:mm:ss a")
      .tz(localTimezone)
      .format("DD/MM/YYYY hh:mm:ss a");
  }
}
export function convertToDateAndTimeDDMMMYYYYHHMMSS(
  utcDateTime: string | undefined
) {
  //  return dayjs.utc(utcDateTime).tz(localTimezone).format("DD MMM YYYY, HH:mm:ss");
  if (!utcDateTime) return "";

  let formattedDateTime = "";

  // Check if the input string is in the format "15/03/2024 13:00:00"
  if (utcDateTime.includes("/")) {
    formattedDateTime = dayjs
      .utc(utcDateTime, "DD/MM/YYYY HH:mm:ss")
      .tz(localTimezone)
      .format("DD MMM YYYY, HH:mm:ss");
  } else {
    // Assuming the input string is in the format "2024-03-15T05:00:00.000Z"
    formattedDateTime = dayjs
      .utc(utcDateTime)
      .tz(localTimezone)
      .format("DD MMM YYYY, HH:mm:ss");
  }

  return formattedDateTime;
}

export function convertToLocalTime(utcDateTime: string) {
  return dayjs.utc(utcDateTime).tz(localTimezone).format("HH:mm:ss");
}

export function convertToLocalDateTime(utcDateTime: string) {
  return dayjs
    .utc(utcDateTime)
    .tz(localTimezone)
    .format("DD-MM-YYYY hh:mm:ss A");
}

export const dayJsUtc = (time?: string | Date) =>
  time ? dayjs(time).utc() : dayjs().utc();

export const dayJs = (time?: string | Date) => (time ? dayjs(time) : dayjs());

export const now = dayJs().format("DD-MMM-YYYY hh:mm A");

export const durationDate = (a?: any, b?: any) => {
  const differentDate = dayjs(b).diff(dayjs(a), "day");
  return differentDate + 1;
};

export const addDay = (date: string, day: number) => {
  return dayjs(date).add(day, "day");
};

export const pickerDisabledDate = (current: any, refDate?: any) => {
  return (
    current && current < (refDate || dayjs().tz(localTimezone).startOf("day"))
  );
};

export const pickerDisableByDates = (
  current: any,
  refStartDate: any,
  refEndDate: any
) => {
  return (
    current &&
    (current <= dayjs(refStartDate).tz(localTimezone).startOf("day") ||
      current >
        dayjs(refEndDate).tz(localTimezone).add(1, "day").startOf("day"))
  );
};

export const pickerDisableAfterDate = (current: any, refDate: any) => {
  return current && current <= dayjs(refDate).tz(localTimezone).startOf("day");
};
