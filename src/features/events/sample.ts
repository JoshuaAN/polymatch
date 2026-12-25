// Illustrative 2025 season snapshot including the Events frame and additional pagination examples.
type EventRow = [
  string,
  string,
  string,
  string,
  string,
  "In progress" | "Complete" | "Upcoming",
];
// prettier-ignore
const rows: EventRow[] = [
 ["2025-04-05","Bay Regional","CABAY","San Jose, CA","Apr 05","In progress"],
 ["2025-03-19","Buckeye Regional","OHCL","Cleveland, OH","Mar 19–22","Complete"],
 ["2025-04-16","FIRST Championship","CMPTX","Houston, TX","Apr 16–19","Upcoming"],
 ["2025-03-26","Idaho Regional","IDBO","Boise, ID","Mar 26–29","Complete"],
 ["2025-03-20","Los Angeles Regional","CALA","El Segundo, CA","Mar 20–23","Complete"],
 ["2025-04-04","New York City Regional","NYNY","New York, NY","Apr 04–06","In progress"],
 ["2025-04-03","Oregon State Fairgrounds","OROSF","Salem, OR","Apr 03–05","In progress"],
 ["2025-03-13","Sacramento Regional","CASAC","Sacramento, CA","Mar 13–16","Complete"],
 ["2025-03-27","Silicon Valley Regional","CASJ","San Jose, CA","Mar 27–30","Complete"],
 ["2025-04-03","Texas District Championship","TXCMP","Houston, TX","Apr 03–05","In progress"],
 ["2025-03-05","Arizona Valley Regional","AZVA","Phoenix, AZ","Mar 05–08","Complete"],
 ["2025-03-12","Canadian Pacific Regional","BCVI","Victoria, BC","Mar 12–15","Complete"],
 ["2025-03-19","Central Illinois Regional","ILPE","Peoria, IL","Mar 19–22","Complete"],
 ["2025-03-26","Colorado Regional","CODE","Denver, CO","Mar 26–29","Complete"],
 ["2025-03-05","Finger Lakes Regional","NYRO","Rochester, NY","Mar 05–08","Complete"],
 ["2025-04-02","Hawaii Regional","HIHO","Honolulu, HI","Apr 02–05","In progress"],
 ["2025-03-12","Heartland Regional","KSLA","Lawrence, KS","Mar 12–15","Complete"],
 ["2025-03-26","Las Vegas Regional","NVLV","Las Vegas, NV","Mar 26–29","Complete"],
 ["2025-03-19","Miami Valley Regional","OHDA","Dayton, OH","Mar 19–22","Complete"],
 ["2025-04-09","Michigan State Championship","MICMP","University Center, MI","Apr 09–12","Upcoming"],
 ["2025-03-05","Midwest Regional","ILCH","Chicago, IL","Mar 05–08","Complete"],
 ["2025-04-02","New England Championship","NECMP","Springfield, MA","Apr 02–05","In progress"],
 ["2025-03-12","Oklahoma Regional","OKOK","Oklahoma City, OK","Mar 12–15","Complete"],
 ["2025-04-09","Ontario District Championship","ONCMP","Mississauga, ON","Apr 09–12","Upcoming"],
 ["2025-03-26","Orange County Regional","CAOC","Costa Mesa, CA","Mar 26–29","Complete"],
 ["2025-03-19","San Diego Regional","CASD","San Diego, CA","Mar 19–22","Complete"],
 ["2025-03-12","South Florida Regional","FLWP","West Palm Beach, FL","Mar 12–15","Complete"],
 ["2025-03-19","Utah Regional","UTWV","West Valley City, UT","Mar 19–22","Complete"],
 ["2025-03-05","Waterloo District Event","ONWA","Waterloo, ON","Mar 05–08","Complete"],
 ["2025-03-26","Wisconsin Regional","WIMI","Milwaukee, WI","Mar 26–29","Complete"],
];
export const events = rows.map(([start, name, code, location, dates, status]) => ({
  name,
  code,
  location,
  dates,
  status,
  start,
}));

// Metadata for the illustrative season, keyed by event rather than host state.
const districtByCode: Record<string, string> = {
  TXCMP: "FIRST in Texas",
  MICMP: "FIRST in Michigan",
  NECMP: "New England",
  ONCMP: "Ontario",
  ONWA: "Ontario",
  OROSF: "Pacific Northwest",
};

const states: Record<string, string> = {
  AZ: "Arizona", BC: "British Columbia", CA: "California", CO: "Colorado",
  FL: "Florida", HI: "Hawaii", ID: "Idaho", IL: "Illinois", KS: "Kansas",
  MA: "Massachusetts", MI: "Michigan", NV: "Nevada", NY: "New York",
  OH: "Ohio", OK: "Oklahoma", ON: "Ontario", OR: "Oregon", TX: "Texas",
  UT: "Utah", WI: "Wisconsin",
};

export const directoryEvents = events.map((event) => {
  const state = event.location.split(", ").at(-1)!;
  // Monday starts of the competition weeks represented in this 2025 snapshot.
  const weeks = ["2025-03-03", "2025-03-10", "2025-03-17", "2025-03-24",
    "2025-03-31", "2025-04-07"];
  const week = weeks.findLastIndex((date) => event.start >= date) + 2;
  return {
    ...event,
    week: event.code === "CMPTX" ? "Championship" : `Week ${week}`,
    country: state === "BC" || state === "ON" ? "Canada" : "United States",
    state: states[state],
    district: districtByCode[event.code] ?? "",
  };
});
