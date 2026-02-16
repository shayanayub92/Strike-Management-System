/**
 * DESI LABELS (Urdu/Hindi mixed English)
 * ======================================
 * Central place for all UI strings so we can use consistent
 * Desi wording across the app. API still uses English values
 * (e.g. category "Academic") for compatibility with backend.
 */

// Category display: backend value → Desi label for UI
export const CATEGORY_LABELS = {
  Academic: "Taleemi / Padhai Wala",
  Campus: "Department ka Masla",
  Facilities: "Facilities",
  Other: "Kuch Aur / Misc",
};

// Category options for create-post dropdown: value is sent to API, label is Desi
export const CATEGORY_OPTIONS = [
  { value: "Academic", label: "Taleemi / Padhai Wala" },
  { value: "Campus", label: "Department ka Masla" },
  { value: "Facilities", label: "Facilities" },
  { value: "Other", label: "Kuch Aur / Misc" },
];

/** Get Desi label for a category value (e.g. "Academic" → "Taleemi / Padhai Wala") */
export function getCategoryLabel(value) {
  return CATEGORY_LABELS[value] || value;
}
