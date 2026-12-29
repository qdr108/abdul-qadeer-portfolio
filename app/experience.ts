const calendar = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Karachi",
  year: "numeric",
  month: "numeric",
});

// Employment dates have month precision, so anniversaries start on the first.
export function experienceYears(asOf = new Date()) {
  const parts = calendar.formatToParts(asOf);
  const year = Number(parts.find((part) => part.type === "year")?.value);
  const month = Number(parts.find((part) => part.type === "month")?.value);

  function completed(startYear: number, startMonth: number) {
    return Math.max(0, year - startYear - (month < startMonth ? 1 : 0));
  }

  return {
    software: completed(2022, 1),
    reactNative: completed(2023, 2),
  };
}
