/**
 * A small sample library, shaped like the rows humble-bundle-keys writes.
 * Keys are invented. Deadlines are stored as "days from now" so the sample
 * never goes stale: the expiry warning always has something to show.
 */

export type KeyStatus = "revealed" | "unrevealed" | "expired";

export interface SampleRow {
  game_title: string;
  platform: string;
  key: string;
  bundle_name: string;
  /** Days until the reveal deadline; negative when it has passed; null for none. */
  days_left: number | null;
  key_status: KeyStatus;
}

export const SAMPLE_ROWS: SampleRow[] = [
  { game_title: "Pentiment", platform: "steam", key: "", bundle_name: "May 2025 Humble Choice", days_left: 9, key_status: "unrevealed" },
  { game_title: "Cocoon", platform: "steam", key: "QF7KM-2XLPA-9ZB3T", bundle_name: "May 2025 Humble Choice", days_left: null, key_status: "revealed" },
  { game_title: "Tunic", platform: "steam", key: "H4RW2-MN8QX-T6CEJ", bundle_name: "May 2025 Humble Choice", days_left: null, key_status: "revealed" },
  { game_title: "Like a Dragon Gaiden", platform: "steam", key: "", bundle_name: "December 2025 Humble Choice", days_left: 23, key_status: "unrevealed" },
  { game_title: "Hades II", platform: "steam", key: "", bundle_name: "May 2026 Humble Choice", days_left: 151, key_status: "unrevealed" },
  { game_title: "Metaphor: ReFantazio", platform: "steam", key: "8DLQ3-VK2PW-XA7NF", bundle_name: "April 2026 Humble Choice", days_left: null, key_status: "revealed" },
  { game_title: "Dredge", platform: "steam", key: "", bundle_name: "January 2025 Humble Choice", days_left: -42, key_status: "expired" },
  { game_title: "Balatro", platform: "steam", key: "ZP9TC-4HWMB-K2R7Q", bundle_name: "Card Games Bundle", days_left: null, key_status: "revealed" },
  { game_title: "Celeste", platform: "steam", key: "M3XVA-J7QK2-PL8DW", bundle_name: "Indie Gems Bundle", days_left: null, key_status: "revealed" },
  { game_title: "Into the Breach", platform: "steam", key: "", bundle_name: "October 2024 Humble Choice", days_left: -120, key_status: "expired" },
  { game_title: "FTL: Faster Than Light", platform: "gog", key: "GOG7Q-2KMXL-WP4RZ", bundle_name: "Humble Indie Bundle 8", days_left: null, key_status: "revealed" },
  { game_title: "Return of the Obra Dinn", platform: "steam", key: "", bundle_name: "December 2025 Humble Choice", days_left: 27, key_status: "unrevealed" },
];

/** Keys the hero cycles through, revealed one character group at a time. */
export const HERO_KEYS = [
  { title: "Tunic · May 2025 Humble Choice", key: "H4RW2-MN8QX-T6CEJ" },
  { title: "Balatro · Card Games Bundle", key: "ZP9TC-4HWMB-K2R7Q" },
  { title: "Celeste · Indie Gems Bundle", key: "M3XVA-J7QK2-PL8DW" },
  { title: "Metaphor: ReFantazio · April 2026", key: "8DLQ3-VK2PW-XA7NF" },
];

export const SEARCH_EXAMPLES = ["unrevealed", "May 2025", "expired"];
