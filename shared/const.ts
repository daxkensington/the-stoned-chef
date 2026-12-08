export const COOKIE_NAME = "sc_session";
export const SESSION_MAX_AGE_S = 60 * 60 * 24 * 7; // 7 days
export const UNAUTHED_ERR_MSG = "Please login (10001)";
export const NOT_ADMIN_ERR_MSG = "You do not have required permission (10002)";

// ── Seasonal operating status ────────────────────────────────────────────────
// The chip truck closed after Oct 31 for the winter season. Flip to false when
// reopening in spring; every public page, status badge, and schema reads it.
export const SEASONALLY_CLOSED = true;
export const SEASONAL_REOPEN_TEXT = "Spring 2027";
export const SEASONAL_CLOSED_HEADING = "Closed for the Winter Season";
export const SEASONAL_CLOSED_BANNER = `${SEASONAL_CLOSED_HEADING} — Reopening ${SEASONAL_REOPEN_TEXT}`;
export const SEASONAL_TYPICAL_HOURS = "11:00 AM – 7:00 PM daily";

// ── Online ordering kill switch ──────────────────────────────────────────────
// Online ordering was switched OFF on 2026-08-23. Flip this to true to reopen
// when the truck is in season; every ordering surface reads it.
//
// `orders.place` refuses on the server whatever the UI renders: the Square
// charge happens server-side, so a hidden button is not a closed till.
export const ONLINE_ORDERING_ENABLED = false;

export const ORDERING_CLOSED_HEADING = SEASONALLY_CLOSED
  ? SEASONAL_CLOSED_BANNER
  : "Online ordering is closed";
export const ORDERING_CLOSED_MSG = SEASONALLY_CLOSED
  ? `The Stoned Chef chip truck and online ordering are closed for the winter season. We're reopening ${SEASONAL_REOPEN_TEXT} at 45 Dundas St, Deseronto — browse our full menu & prices now to plan your spring visit.`
  : "We're not taking online orders right now. The truck is still open daily 11:00 AM – 7:00 PM at 45 Dundas St, Deseronto — come order at the window.";
