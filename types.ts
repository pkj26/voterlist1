export interface AssemblyConstituency {
  id: string;
  name: string;
  number: number;
  lokSabhaName: string;
  dataYear: string; 
  partsCount: number; 
  price: number;
  sirReady?: boolean; // New flag for SIR 2026 status
}

export interface StateData {
  id: string;
  name: string;
  code: string;
  totalSeats: number;
  acs: AssemblyConstituency[];
  sirProgress?: number; // 0-100 progress for SIR 2026
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  image?: string;
}

export type ViewState = 'HOME' | 'STATE_VIEW' | 'CONTACT' | 'NEWS' | 'PRINTING' | 'APP_DEV' | 'SURVEY' | 'DATA_CONVERSION' | 'FREE_TOOLS' | 'FORM20' | 'SIR_2026';

export interface AIResponse {
  text: string;
  loading: boolean;
  error?: string;
}