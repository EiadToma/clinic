// Coordinates share the original 600 x 694 foot illustration's coordinate system.
// Region IDs are persisted by the API; keep them stable when editing the geometry.
const footCoordinates = [
  ["1",180,48.58,50,50],
  ["2",180,104.1,50,50],
  ["3",120,104.1,50,50],
  ["4",60,152.68,20,20],
  ["5",42,152.68,20,20],
  ["6",30,145.74,20,20],
  ["7",24,131.86,20,20],
  ["8",18,111.04,20,20],
  ["9",180,208.2,50,50],
  ["10",192,277.6,50,50],
  ["11",132,263.72,50,50],
  ["12",78,284.54,50,50],
  ["13",18,312.3,30,30],
  ["14",54,381.7,50,50],
  ["15",36,437.22,50,50],
  ["16",96,444.16,50,50],
  ["17",150,464.98,50,50],
  ["18",192,496.21,20,20],
  ["115",210,492.74,20,20],
  ["116",222,485.8,20,20],
  ["117",234,478.86,20,20],
  ["119",237,461.51,20,20],
  ["19",54,555.2,50,50],
  ["20",36,617.66,50,50],
  ["21",96,610.72,50,50],
  ["22",150,631.54,50,50],
  ["23",210,652.36,30,30],
  ["24",360,55.52,60,60],
  ["25",330,117.98,80,80],
  ["26",369,204.73,20,20],
  ["27",360,222.08,20,20],
  ["28",348,194.32,20,20],
  ["29",336,208.2,20,20],
  ["30",330,222.08,20,20],
  ["31",333,180.44,20,20],
  ["32",324,194.32,20,20],
  ["33",318,208.2,20,20],
  ["34",324,173.5,15,15],
  ["35",318,180.44,15,15],
  ["36",312,194.32,15,15],
  ["37",318,152.68,15,15],
  ["38",312,166.56,15,15],
  ["39",306,180.44,15,15],
  ["40",480,55.52,60,60],
  ["41",492,117.98,80,80],
  ["42",510,204.73,20,20],
  ["43",516,222.08,20,20],
  ["44",528,235.96,20,20],
  ["45",534,201.26,20,20],
  ["46",540,215.14,20,20],
  ["47",552,229.02,20,20],
  ["48",546,187.38,20,20],
  ["49",552,201.26,20,20],
  ["50",564,215.14,20,20],
  ["51",558,180.44,15,15],
  ["52",567,187.38,15,15],
  ["53",576,201.26,15,15],
  ["54",570,166.56,15,15],
  ["55",576,173.5,15,15],
  ["56",582,187.38,15,15],
  ["57",492,312.3,60,60],
  ["58",486,409.46,20,20],
  ["59",522,402.52,20,20],
  ["60",540,402.52,20,20],
  ["61",558,402.52,20,20],
  ["62",576,395.58,20,20],
  ["63",348,312.3,60,60],
  ["64",306,388.64,20,20],
  ["65",318,395.58,20,20],
  ["66",336,402.52,20,20],
  ["67",354,409.46,20,20],
  ["68",390,409.46,20,20],
  ["69",324,548.26,60,60],
  ["70",324,610.72,60,60],
  ["71",312,520.5,20,20],
  ["72",318,499.68,20,20],
  ["73",318,485.8,20,20],
  ["74",333,513.56,20,20],
  ["75",339,499.68,15,15],
  ["76",339,485.8,15,15],
  ["77",339,471.92,15,15],
  ["78",354,513.56,20,20],
  ["79",354,492.74,15,15],
  ["80",354,478.86,15,15],
  ["81",354,464.98,15,15],
  ["82",372,513.56,20,20],
  ["83",372,492.74,15,15],
  ["84",372,478.86,15,15],
  ["85",372,464.98,15,15],
  ["86",390,520.5,20,20],
  ["87",396,492.74,15,15],
  ["88",396,478.86,15,15],
  ["89",396,464.98,15,15],
  ["90",516,548.26,60,60],
  ["91",516,610.72,60,60],
  ["92",486,520.5,20,20],
  ["93",486,499.68,20,20],
  ["94",486,478.86,20,20],
  ["95",486,464.98,20,20],
  ["96",507,513.56,20,20],
  ["97",507,492.74,20,20],
  ["98",507,478.86,20,20],
  ["99",507,464.98,20,20],
  ["100",528,513.56,20,20],
  ["101",528,492.74,20,20],
  ["102",528,478.86,20,20],
  ["103",528,464.98,20,20],
  ["104",546,513.56,20,20],
  ["105",546,499.68,15,15],
  ["106",546,485.8,15,15],
  ["107",546,471.92,15,15],
  ["108",564,520.5,20,20],
  ["109",564,506.62,15,15],
  ["110",564,492.74,15,15],
  ["111",561,485.8,15,15],
];

function footView(id) {
  const value = Number(id);
  if (value <= 8) return 'Side view 1';
  if (value <= 13) return 'Side view 2';
  if (value <= 18 || value >= 115) return 'Side view 3';
  if (value <= 23) return 'Side view 4';
  if (value <= 39) return 'Upper view, left drawing';
  if (value <= 56) return 'Upper view, right drawing';
  if (value <= 62) return 'Front view, right drawing';
  if (value <= 68) return 'Front view, left drawing';
  if (value <= 89) return 'Sole view, left drawing';
  return 'Sole view, right drawing';
}

export const footRegions = footCoordinates.map(([id, x, y, width, height]) => ({
  id,
  label: footView(id) + ', region ' + id,
  shape: 'ellipse',
  x,
  y,
  width,
  height,
}));

// The old 650 x 400 background used cover, anchored at the top left. Convert
// its hotspots to the full image's coordinates so the illustration can fit
// responsively without cropping its labels or the posterior view.
const legScale = 609 / 400;
const legViews = ['Medial', 'Anterior', 'Lateral', 'Posterior'];
const legColumns = [0.2, 0.4, 0.6, 0.85];
const legRows = [0.1, 0.3, 0.45, 0.6, 0.74];
export const legRegions = legViews.flatMap((view, column) =>
  legRows.map((row, index) => ({
    id: String(column * 5 + index + 1),
    label: view + ' view, region ' + (index + 1),
    shape: 'rect',
    x: legColumns[column] * 650 * legScale,
    y: row * 400 * legScale,
    width: 50 * legScale,
    height: 50 * legScale,
  })),
);

export function normalizeRegionIds(values) {
  if (typeof values === 'string') {
    try {
      values = JSON.parse(values);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(values)) return [];
  return [...new Set(values
    .filter(value => typeof value === 'string' || (typeof value === 'number' && Number.isFinite(value)))
    .map(value => String(value).trim())
    .filter(Boolean))];
}

export function toggleRegionId(values, id) {
  const selected = normalizeRegionIds(values);
  const key = String(id);
  return selected.includes(key)
    ? selected.filter(value => value !== key)
    : [...selected, key];
}
