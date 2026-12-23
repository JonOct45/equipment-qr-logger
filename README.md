# Serial & QR Scanner

Fast, zero-setup mobile web scanner for reading **printed alphanumeric serial numbers** as well as **QR codes & barcodes**, building a live deduplicated table, and copying the serial numbers as a clean list.

---

## How to Use

1. **Open in a mobile browser:** Open the hosted page in Safari (iOS) or Chrome (Android).
   * *Tip: Tap **Share → Add to Home Screen** to launch it like a native app.*
2. **Select scan mode:**
   * **`Text Serial`** — Reads printed alphanumeric serial numbers of varying lengths inside the horizontal box (ignores nearby QR codes).
   * **`QR / Barcode`** — Reads QR codes and 1D barcodes centered in the square box (ignores printed text).
3. **Scan continuously:**
   * Tap **Start Continuous Scan** and allow camera access.
   * Sweep across items — the camera stays open, chimes + flashes green on each read, and adds each serial to **Scanned Serials** below (`#`, `Serial Number`, `Source`, `Scanned` time, plus `×` to delete any single row).
   * *(You can also enter a serial manually and tap **Add**.)*
4. **Copy as a list:**
   * Tap **Copy Serials** to copy **just the serial numbers** as a vertical list (one per line):
     ```text
     A123456
     T38503723
     U493
     ```
   * Paste directly into any spreadsheet column, ticket, email, or message *(or tap **CSV** to download the full table including timestamps)*.

---

## Optional: Local Pattern Filter

By default, **Text Serial** mode accepts variable-length alphanumeric codes (`1–3` letters followed by `2–12` digits). To save a custom local prefix/length range on a device, open the URL once with `#<LETTERS><MIN>-<MAX>` (e.g. `#AT3-9`) or an encoded `#k=...` filter key; append `#reset` anytime to clear a saved filter.
