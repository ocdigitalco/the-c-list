import type { ReadBoxGuaranteeKey } from "@/lib/boxGuarantees";
export type V2Theme = "light" | "dark";

export interface SidebarPlayer {
  id: number;
  name: string;
  totalCards: number;
  hasRookie: boolean;
}

export interface SetStats {
  insertSets: number;
  athletes: number;
  cards: number;
  numberedParallels: number;
  oneOfOnes: number;
}

export interface LeaderboardRow {
  id: number;
  name: string;
  team: string | null;
  isRookie: boolean;
  totalCards: number;
  autographs: number;
  inserts: number;
  numberedParallels: number;
  nbaPlayerId: number | null;
  ufcImageUrl: string | null;
  mlbPlayerId: number | null;
}

export interface InsertSetDetail {
  insertSetId: number;
  insertSetName: string;
  appearances: {
    cardNumber: string;
    team: string | null;
    isRookie: boolean;
    subsetTag: string | null;
    coPlayers: { id: number; name: string }[];
  }[];
  parallels: { id: number; name: string; printRun: number | null }[];
}

// The per-box hit-guarantee fields are derived from READ_BOX_GUARANTEE_KEYS so
// this type and the guard/readers cannot drift.
export type BoxConfigSingle = {
  cards_per_pack?: number;
  packs_per_box?: number;
  boxes_per_case?: number | null;
  total_boxes_produced?: number;
  total_packs_produced?: number;
  notes?: string;
  note?: string;
} & Partial<Record<ReadBoxGuaranteeKey, number>> & {
    [key: string]: number | string | null | undefined;
  };

export type BoxConfigMulti = Record<string, BoxConfigSingle>;

export interface BoxFormatSummary {
  label: string;
  packsPerBox: number;
  autosPerBox: number;
  notes?: string;
}
