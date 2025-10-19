import moment from "moment-timezone";

const currentTimeZone = moment.tz.guess();
// console.log("🚀 ~ currentTimeZone:", currentTimeZone)

export const convertDateToUTC = (localDate, dayType) => {
  console.log("🚀 ~ convertDateToUTC ~ dayType:", dayType, localDate);
  let utcDate;
  switch (dayType) {
    case "start":
      utcDate = moment(localDate, currentTimeZone)
        .startOf("day")
        .utc()
        .format();
      // console.log("🚀 ~ convertDateToUTC ~ utcDate:", utcDate)
      break;
    case "end":
      utcDate = moment(localDate, currentTimeZone).endOf("day").utc().format();
      break;
    default:
      utcDate = moment(localDate, currentTimeZone).utc().format();
      break;
  }
  return utcDate;
};

export const convertUTCToLocalDate = (utcDate) => {
  const localDate = moment(utcDate).local().format();
  return localDate;
};

export const convertTimeToUTC = (localTime) => {
  const utcTime = moment(localTime, "HH:mm", currentTimeZone).utc().format();
  return utcTime;
};

// export const convertUtcToLocal = (utcTime) => {
//   const currentTimeZone = moment.tz.guess();
//   const timeInZone = moment(utcTime).tz(currentTimeZone).format("hh:mm A");
//   return timeInZone;
// };

export const convertUtcToLocal = (utcTime) => {
  if (!utcTime) return null;

  const currentTimeZone = moment.tz.guess();

  // Add today's date to form a valid datetime string
  const today = moment().format("YYYY-MM-DD");
  const fullTime = `${today}T${utcTime}Z`; // assume input is UTC

  const timeInZone = moment.utc(fullTime).tz(currentTimeZone).format("hh:mm A");
  return timeInZone;
};

// export const convertToLocalTime = (timeStr) => {
//   const dateUTC = new Date(`1970-01-01T${timeStr}Z`);
//   return dateUTC.toLocaleTimeString([], {
//     hour: "2-digit",
//     minute: "2-digit",
//     hour12: false, // or true for AM/PM format
//   });
// };

export const convertTime = (timeString) => {
  return moment(timeString, "HH:mm:ss").local().format("hh:mm A");
};

export const convertUtcToLocalTo24 = (utcTime) => {
  const currentTimeZone = moment.tz.guess();
  const timeInZone = moment(utcTime).tz(currentTimeZone).format("HH:mm");
  return timeInZone;
};

export const convertDateToUTCWithResetTime = (localDate) => {
  const date = moment(new Date(localDate))
    .startOf("day")
    .format("YYYY-MM-DD[T]HH:mm:ss[Z]");

  return date;
};

/**
 * Converts a JS Date object or valid date string to 'YYYY-MM-DD' format
 * @param {Date|string|null} date - Date object or date string
 * @returns {string|null} Formatted date or null
 */
export const formatDateToYMD = (date) => {
  if (!date) return null;

  const m = moment(date);
  return m.isValid() ? m.format("YYYY-MM-DD") : null;
};

// 2025-07-11T19:00:00.000Z -> YYYY-MM-DD
export const formatDate = (dateString) => {
  return moment(dateString).format("YYYY-MM-DD");
};
// 2025-07-11T19:00:00.000Z ->  Output: "11 Jul, 2025" (in local timezone)
export const formatDateToLocal = (dateString) => {
  return moment(dateString).local().format("DD MMMM, YYYY");
};

export const capitalizeFirstLetter = (string) => {
  if (string) {
    return string.charAt(0).toUpperCase() + string.slice(1);
  } else {
    return "";
  }
};

export const capitalizeString = (str) => {
  return str.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
};

export const capitalizeFirstLetter2 = (str) => {
  const spaced = str.replace(/([A-Z])/g, " $1").trim();
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
};

export const timeAgo = (utcDate) => {
  if (!utcDate) return "";

  // Support both ISO and 'YYYY-MM-DD HH:mm:ss' as UTC
  const date = moment
    .utc(utcDate, [moment.ISO_8601, "YYYY-MM-DD HH:mm:ss"])
    .local();
  const now = moment();

  if (date.isAfter(now)) {
    return date.format("DD MMM, YYYY hh:mm A");
  }

  const diff = moment.duration(now.diff(date));
  const days = Math.floor(diff.asDays());
  const hours = Math.floor(diff.asHours()) % 24;
  const minutes = Math.floor(diff.asMinutes()) % 60;
  const seconds = Math.floor(diff.asSeconds()) % 60;

  const parts = [];
  if (days > 0) parts.push(`${days} day${days !== 1 ? "s" : ""}`);
  if (hours > 0) parts.push(`${hours} hour${hours !== 1 ? "s" : ""}`);
  if (minutes > 0) parts.push(`${minutes} minute${minutes !== 1 ? "s" : ""}`);
  if (parts.length === 0 && seconds >= 0) {
    parts.push(`${seconds} second${seconds !== 1 ? "s" : ""}`);
  }

  return `${parts.join(", ")} ago`;
};
