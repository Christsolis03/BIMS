# BIMS — Barangay Information Management System

BIMS is an academic demonstration implementation based on the BarangayHub proposal. It combines the proposal's resident registration, administrator verification, community concern reporting with optional photo/video and location details, service requests, appointment requests, and tracking with the expanded document-request queue, announcements, email notifications, and Excel reporting requirements.

## Technology
- Node.js + Express backend
- HTML, CSS, and JavaScript responsive frontend
- ExcelJS workbook as the demo's primary record store (`backend/data/bims_database.xlsx`)
- express-session and bcryptjs for login/password hashing
- Nodemailer for SMTP or clearly-labelled simulated notifications
- Multer for optional image/video attachments

## Requirements
- Node.js 18 or later
- npm

## Installation
1. Extract the project folder.
2. Open a terminal in `BIMS/`.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Copy `.env.example` to `.env` and change `SESSION_SECRET` and the administrator password.
5. Start the server:
   ```bash
   npm start
   ```
6. Open the **Resident Portal** at `http://localhost:3000`.
7. Open the separate **Administrator Portal** at `http://localhost:3000/admin`.

The Excel workbook and initial demonstration records are created automatically on first startup.

## Separate user interfaces
- Resident Portal (`/`): contains resident-facing announcements, services, document requests, reporting, appointments, and request tracking. It does not display administrator navigation or dashboard modules.
- Administrator Portal (`/admin`): contains the administrative login and dashboard only. It does not display resident-facing portal pages.
- Signing in with an administrator account from the resident portal redirects to `/admin`. Resident accounts are not allowed into the administrator portal.

## Demonstration accounts
- Administrator: `admin@bims.local` / `Admin123!`
- Resident: `juan@example.com` / `Resident123!`

Change the administrator credentials in `.env` before sharing or deploying. The seeded resident account is for demonstration only. New resident registrations are initially unverified; the administrator can verify them from Resident Records. For this prototype, verification is a status flag only; government-ID image capture and actual identity validation are not implemented. Use dummy data only.

## Email notifications
Default `EMAIL_MODE=demo` records a simulated notification in the Notifications worksheet and the admin notification view. It does **not** send an email. For SMTP, set `EMAIL_MODE=smtp`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `EMAIL_FROM` in `.env`. A successful SMTP handoff is labelled `SENT`; it is not proof of final inbox delivery.

## Excel workbook
The workbook is generated at `backend/data/bims_database.xlsx`. Worksheets include Residents, Document Requests, Queue Management, Community Reports, Service Requests, Appointments, Announcements, Request History, Activity Logs, and Notifications. Admins can download a workbook export from the dashboard.

## Main demonstration flow
1. Sign in as the seeded resident.
2. Submit a document request; record the generated reference and queue number.
3. Use Track Request to check its status.
4. Sign out and sign in as administrator.
5. Open Document Requests, update its status, and save.
6. Return to the resident tracking page to see the updated status.
7. Use Announcements to create a notice; it appears on the public homepage after reload.
8. Submit a community concern and service/appointment requests from the resident portal; review them in the admin tabs.
9. Export the workbook.

## Important scope and prototype limitations
- This is a local academic prototype, not a production barangay service. Use fictional/sample resident information only.
- Identity verification is a manually controlled boolean flag; no actual government-ID upload, OCR, or verification workflow is implemented.
- Community issue location is captured as a typed location plus optional coordinates; an interactive map pin is not included.
- The demo uses a local Excel file, which is not a multi-user database. It serializes writes within one Node process, but it is not suitable for concurrent multi-server deployment or high-volume production use.
- The public request tracking endpoint returns only limited fields, but reference numbers should still be treated as private. Add an additional identity check before real deployment.
- Session storage uses Express's in-memory store for development. Configure a persistent session store and HTTPS secure cookies for deployment.
- Uploads are restricted to image/video MIME types and 8 MB per file; additional malware scanning and retention controls are needed for production.
- Appointment/service/report records can be reviewed in the admin dashboard. The detailed workflow for these modules is intentionally simpler than the document request lifecycle.
- Automated tests have not been executed in this environment. See `documentation/BIMS_Test_Documentation.docx` and `documentation/BIMS_Test_Plan.xlsx`; test statuses are marked NOT RUN until verified against a running instance.

## Project structure
```text
BIMS/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   ├── data/
│   ├── uploads/
│   └── server.js
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── documentation/
├── .env.example
├── package.json
└── README.md
```
