# Google Sheets Database Setup

This portfolio uses **Google Sheets** as its live database, with an automatic fallback to the local Excel workbook at `data/portfolio.xlsx` so everything works immediately out of the box.

## Option 1: Easiest Setup (Import `data/portfolio.xlsx` to Google Sheets)

1. Run the app once (`npm run dev` or visit `/`) — this automatically generates `data/portfolio.xlsx` with 5 pre-populated sheets:
   - `Profile` (`key`, `value`)
   - `Experience` (`id`, `company`, `role`, `period`, `location`, `summary`, `highlights`, `metrics`)
   - `Projects` (`id`, `title`, `subtitle`, `category`, `description`, `architecture`, `highlights`, `techStack`, `metrics`, `liveUrl`, `repoUrl`)
   - `Skills` (`id`, `name`, `category`, `level`, `context`)
   - `Messages` (`timestamp`, `name`, `email`, `subject`, `message`)
2. Upload `data/portfolio.xlsx` to Google Drive and choose **Open with Google Sheets → Save as Google Sheets**.
3. Copy the **Spreadsheet ID** from the URL:
   `https://docs.google.com/spreadsheets/d/<SPREADSHEET_ID>/edit`
4. Create a **Google Cloud Service Account** with the **Google Sheets API** enabled, generate a JSON key, and share your Google Sheet (Editor access) with the service account email.
5. Create `.env.local` in the project root using `.env.example`:
   ```env
   GOOGLE_SHEETS_ID=...
   GOOGLE_SERVICE_ACCOUNT_EMAIL=...
   GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
   ```
6. Restart the dev server. The navbar badge will switch from `Excel DB` to `Google Sheets` automatically, and contact form submissions will append straight to the `Messages` tab!
