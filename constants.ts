import { StateData, AssemblyConstituency } from './types.ts';

export const APP_NAME = "VoterListExcel.in";
export const CONTACT_WHATSAPP = "918949656466"; 

const getProfessionalPrice = (no: number) => {
  // Base price 4500 + variance (0-500) = Range 4500 to 5000
  const base = 4500;
  const variance = (no * 37) % 501; 
  return base + variance;
};

// --- DATA SOURCE: PUNJAB (117) ---
const PB_DATA = [
  { no: 1, name: "Sujanpur" }, { no: 2, name: "Bhoa (SC)" }, { no: 3, name: "Pathankot" }, { no: 4, name: "Gurdaspur" }, { no: 5, name: "Dina Nagar (SC)" }, { no: 6, name: "Qadian" }, { no: 7, name: "Batala" }, { no: 8, name: "Sri Hargobindpur (SC)" }, { no: 9, name: "Fatehgarh Churian" }, { no: 10, name: "Dera Baba Nanak" }, 
  { no: 11, name: "Ajnala" }, { no: 12, name: "Raja Sansi" }, { no: 13, name: "Majitha" }, { no: 14, name: "Jandiala (SC)" }, { no: 15, name: "Amritsar North" }, { no: 16, name: "Amritsar West (SC)" }, { no: 17, name: "Amritsar Central" }, { no: 18, name: "Amritsar East" }, { no: 19, name: "Amritsar South" }, { no: 20, name: "Attari (SC)" }, 
];

export const generateConstituencies = (stateCode: string, totalSeats: number): AssemblyConstituency[] => {
  const mapData = (dataArr: { no: number, name: string }[], label: string) => {
    return dataArr.map(d => ({
      id: `${stateCode.toLowerCase()}-${d.no}`,
      number: d.no,
      name: d.name,
      lokSabhaName: `${label} Data Hub`,
      price: getProfessionalPrice(d.no),
      dataYear: "2026-27",
      partsCount: 200 + (d.no % 50),
      sirReady: (d.no % 3 === 0) // Simulating some ready for 2026
    }));
  };

  let realData: { no: number, name: string }[] = [];
  if (stateCode === 'PB') realData = PB_DATA;

  const baseList = mapData(realData, stateCode);
  const existingNumbers = new Set(baseList.map(ac => ac.number));
  const fullList: AssemblyConstituency[] = [...baseList];

  for(let i = 1; i <= totalSeats; i++) {
    if (!existingNumbers.has(i)) {
      fullList.push({
        id: `${stateCode.toLowerCase()}-${i}`,
        number: i,
        name: `${stateCode} Constituency ${i}`,
        lokSabhaName: "Verified Node",
        price: getProfessionalPrice(i),
        dataYear: "2026-27",
        partsCount: 220,
        sirReady: (i % 4 === 0)
      });
    }
  }

  return fullList.sort((a,b) => a.number - b.number);
};

export const INDIAN_STATES: StateData[] = [
  { id: 'pb', name: 'Punjab', code: 'PB', totalSeats: 117, acs: [], sirProgress: 85 },
  { id: 'wb', name: 'West Bengal', code: 'WB', totalSeats: 294, acs: [], sirProgress: 70 },
  { id: 'dl', name: 'Delhi', code: 'DL', totalSeats: 70, acs: [], sirProgress: 95 },
  { id: 'up', name: 'Uttar Pradesh', code: 'UP', totalSeats: 403, acs: [], sirProgress: 60 },
  { id: 'mp', name: 'Madhya Pradesh', code: 'MP', totalSeats: 230, acs: [], sirProgress: 45 },
  { id: 'br', name: 'Bihar', code: 'BR', totalSeats: 243, acs: [], sirProgress: 55 },
  { id: 'rj', name: 'Rajasthan', code: 'RJ', totalSeats: 200, acs: [], sirProgress: 40 },
  { id: 'gj', name: 'Gujarat', code: 'GJ', totalSeats: 182, acs: [], sirProgress: 30 },
  { id: 'od', name: 'Odisha', code: 'OD', totalSeats: 147, acs: [], sirProgress: 20 },
  { id: 'ka', name: 'Karnataka', code: 'KA', totalSeats: 224, acs: [], sirProgress: 15 },
];

INDIAN_STATES.forEach(s => s.acs = generateConstituencies(s.code, s.totalSeats));