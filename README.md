# Equipment Text & QR Scanner

Live mobile scanner for reading **printed `L######` / `R######` / `H######` equipment IDs** (e.g. `R300485`, `L301845`, `H300120`) as well as **QR codes**, tracking items across locations (`Base`, `HQ`, `Eccles`, `Shop`), and syncing directly to Google Sheets.

👉 **Open Live App:** **[https://jonoct45.github.io/equipment-qr-logger/](https://jonoct45.github.io/equipment-qr-logger/)**

---

## 1. Quick Start (For Team Members)

1. **Open the link on your phone:** Visit [https://jonoct45.github.io/equipment-qr-logger/](https://jonoct45.github.io/equipment-qr-logger/) in Safari (iPhone) or Chrome (Android).
   * *Tip: Tap **Share → Add to Home Screen** so you can open it like a normal phone app.*
2. **Set your info:**
   * **User:** Type or select your name (saved automatically on your phone).
   * **Location:** Pick `Base`, `HQ`, `Eccles`, or `Shop`.
   * **Status:** Pick `Checked Out`, `Checked In`, `Available`, or `Maintenance`.
3. **Scan equipment (Toggle between `Text ID` vs. `QR / Barcode`):**
   * Use the **`Text ID (L / R / H)`** | **`QR / Barcode`** toggle to choose which type to read (so nearby QR codes and printed IDs don't interfere with each other — you can switch modes anytime, even while the camera is open).
   * Tap **Start Continuous Scan** and align the label inside the aiming box — the camera stays open so you can scan item after item continuously (flashing green + beeping on each hit).
   * *(If a label is damaged, type the ID into **Or enter ID manually...** and tap **Log Item**.)*

### Spreadsheet Columns
Every scan stores these 5 columns (re-scanning an existing `Device ID` updates its row with the new location, status, and timestamp):

| Device ID | User | Location | Status | Last Scanned |
| :--- | :--- | :--- | :--- | :--- |
| `R300485` | `Alex Rivera` | `Shop` | `Checked In` | `12/17/26, 7:45 AM` |

---

## 2. Option A: Copy & Paste Into Any Spreadsheet (No Setup)

If you haven't connected Auto-Sync yet, you can still move scans into Google Sheets or Excel in two taps:

1. Scan your items on your phone.
2. Tap **📋 Copy Sheet** (or tap **CSV** to download a file).
3. Open Google Sheets or Excel, click cell **`A1`**, and press **Paste** — all 5 columns and rows line up automatically.

---

## 3. Option B: Set Up Automatic Google Sheet Sync (One-Time Setup)

Connect a Google Sheet once so every scan automatically saves to your spreadsheet in real time — no copy/pasting needed.

### Step 1: Prepare Your Google Sheet
1. Open the Google Sheet where you want scans stored.
2. Make sure there is a tab at the bottom named **`Logs`** *(if not, the script will create a `Logs` tab and add the headers `Device ID | User | Location | Status | Last Scanned` automatically)*.

### Step 2: Add the Apps Script Backend
1. Inside your Google Sheet, click **Extensions → Apps Script** in the top menu.
2. Delete any placeholder code in `Code.gs`, copy everything from **[`Code.gs`](./Code.gs)** in this repo, and paste it in.
3. Click the **Save (💾)** icon at the top.

### Step 3: Deploy & Copy the `/exec` URL
1. At the top right of Apps Script, click **Deploy → New deployment**.
2. Click the gear icon ⚙️ next to *"Select type"* and choose **Web app**.
3. Set these two dropdowns carefully:
   * **Execute as:** `Me`
   * **Who has access:** **`Anyone`** *(required so phones can send scans without hitting a Google sign-in wall)*
4. Click **Deploy** *(if Google prompts you to Authorize access, click **Review permissions → Advanced → Go to project (unsafe) → Allow**)*.
5. Copy the **Web app URL** — make sure it ends in **`/exec`** (not `/dev`):
   ```text
   https://script.google.com/macros/s/AKfycb.../exec
   ```

### Step 4: Connect the URL to the Scanner App
Choose **either** method below:

* **Connect for Everyone Automatically (Recommended):**
  1. Open [`index.html`](./index.html) and find `DEFAULT_APPS_SCRIPT_URL` near line 311:
     ```javascript
     const DEFAULT_APPS_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_ID_HERE/exec";
     ```
  2. Paste your `/exec` URL inside the quotes, commit, and push to GitHub. Now every phone opening the app syncs to your Google Sheet automatically with zero setup.

* **Or Connect on a Single Device:**
  1. At the bottom of the scanner webpage, tap **⚙️ Optional Google Sheet Auto-Sync**.
  2. Paste your `/exec` URL into the box (it saves on that phone). Tap **↻ Pull** anytime to load existing rows from the Google Sheet.

---

## Troubleshooting Tips
* **Why isn't the live camera working inside Google Apps Script directly?**  
  Google Apps Script wraps web apps inside a sandboxed `<iframe>` without `allow="camera"`, which causes browsers to block live video. Always open the scanner via the **GitHub Pages `https://` link** above instead of a `script.google.com` link.
* **I edited `Code.gs`, why didn't my changes take effect?**  
  In Google Apps Script, clicking Save does not update a live `/exec` link. Go to **Deploy → Manage deployments → Edit (✏️) → Version: New version → Deploy**.
