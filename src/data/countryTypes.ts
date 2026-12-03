import type { SectorId } from './sectors';

export type Region = 'gulf' | 'europe';
export type CorridorStatus = 'open' | 'conditional' | 'restricted';

export interface Country {
  slug: string;
  name: string;
  short: string;
  region: Region;
  status: CorridorStatus;
  statusNote: string;
  overview: string;
  demand: SectorId[];
  roles: string[];
  compliance: string[];
  permitStep: string;
  timeline: string;
  notes: string[];
  faqs: { q: string; a: string }[];
}

export const statusLabel: Record<CorridorStatus, string> = {
  open: 'Active corridor',
  conditional: 'Case-by-case',
  restricted: 'Restricted: advisory only',
};
