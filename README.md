# Equipment QR Scanner

Simple mobile-friendly QR code scanner for logging equipment check-ins/check-outs and exporting directly to Google Sheets or Excel.

## How to Use
1. **Open the live scanner page** on your phone (Safari on iOS, Chrome on Android).  
   *Tip: Tap **Share → Add to Home Screen** to launch it like an app.*
2. **Set your info:** Enter your **User** name (saved automatically on your phone), and pick the **Location** (`Base`, `HQ`, `Eccles`, `Shop`) and **Status**.
3. **Scan QR codes:** Tap **📷 Scan QR Code**, allow camera access, and point at an equipment QR code. It will vibrate and add/update the row in **Scanned Sheet** below automatically. *(You can also type a Device ID manually and tap **Add**.)*
4. **Copy / Export:** Tap **📋 Copy Sheet** and paste directly into Google Sheets or Excel (columns and rows line up automatically), or tap **CSV** to download a `.csv` file.

## Optional: Shared Google Sheet Auto-Sync
To have everyone's scans sync automatically into a single Google Sheet:
1. Open your Google Sheet → **Extensions → Apps Script**.
2. Paste the contents of [`Code.gs`](./Code.gs) into `Code.gs` and **Save**.
3. Click **Deploy → New deployment** (type: **Web app**, *Execute as: Me*, *Who has access: Anyone*).
4. Copy the `/exec` URL and paste it under **⚙️ Optional Google Sheet Auto-Sync** at the bottom of the app (or set it in `index.html`).
