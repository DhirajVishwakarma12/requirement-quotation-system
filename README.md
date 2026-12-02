# Triovex Ltd Requirement & Quotation Portal

![Triovex Developers logo](frontend/public/triovex-developers-logo.jpeg)

> A responsive workspace for clients and the Triovex Ltd team to define project requirements, negotiate budgets, track approved versions, assign developers, and deliver quotations.

**Stack:** React 18 · Vite 6 · React Router 6 · Node.js · Express 4 · MongoDB · Mongoose · Nodemailer

This repository contains the frontend and API for the portal. Clients register and submit ideas; admins coordinate requirements, budgets, assignments, and quotations; developers review assigned projects and collaborate through discussions.

## Contents

- [Product overview](#product-overview)
- [Features](#features)
- [Roles and permissions](#roles-and-permissions)
- [Open and navigate the UI](#open-and-navigate-the-ui)
- [Client guide](#client-guide-create-and-refine-an-idea)
- [Admin guide](#admin-guide-plan-agree-and-assign)
- [Developer guide](#developer-guide-review-assigned-work)
- [End-to-end workflow](#end-to-end-project-workflow)
- [Architecture](#architecture)
- [Setup](#setup)
- [Configuration](#configuration)
- [API reference](#api-reference)
- [Data model](#data-model)
- [Security and deployment](#security-and-deployment)
- [Troubleshooting](#troubleshooting)
- [Creating staff accounts](#creating-staff-accounts)
- [Known limitations](#known-limitations)
- [Development scripts](#development-scripts)

## Product overview

The portal keeps the project brief, active feature scope, budget negotiation, requirement history, team discussion, developer assignment, and quotation together in one role-aware workspace. Its workflow is designed to make decisions visible: offer confirmations are recorded, requirement snapshots are versioned, and quotations refer to a confirmed snapshot.

### At a glance

| Area | What it supports |
|---|---|
| Project intake | Client ideas, website type, scope level, feature suggestions, and initial budget offer |
| Requirements | Active feature editing, soft removal, version snapshots, change tags, and version confirmation |
| Budget | Client offer, admin counter offer, client re-counter offer, and two-party confirmation |
| Delivery | Developer assignment and itemized quotation emails to the client and developer |
| Collaboration | Project discussions shared by the client, admin, and assigned developer |
| Access | Client ownership, admin-wide access, and developer assignment-based access |

## Features

- **Email-verified accounts:** Public registration creates client accounts. A six-digit code verifies the email address before the first session.
- **Role-aware workspace:** Clients see their own ideas, admins see all projects, and developers see only assigned projects.
- **Guided intake:** Basic, Medium, and Advanced scopes provide suggested features with descriptions; clients can select and submit an initial budget.
- **Requirement lifecycle:** Admins add, edit, and remove active features. Saving creates a snapshot with added, modified, and removed tags; removed features remain in history.
- **Budget negotiation:** Admins and clients exchange offers in turn. Both parties must confirm the same current offer before it is considered agreed.
- **Quotation workflow:** Admins select a confirmed version, enter developer and other costs, and email separate copies to the client and assigned developer.
- **Project discussion:** Authorized participants can send messages in the shared project workspace.
- **Responsive interface:** Layouts adapt across phone, tablet, and desktop sizes, including the project list, forms, and information pages.
- **Email status:** The admin sees whether the mail provider accepted each recipient; provider acceptance does not guarantee inbox delivery.

## Roles and permissions

- **Client** — registers through the public UI, creates ideas, selects suggested features, submits and discusses a budget offer, reviews requirement versions, and discusses the project with the Triovex Ltd team.
- **Admin** — reviews all projects, negotiates budgets, edits project features, saves and confirms requirement versions, assigns a developer account, and sends a quotation to the client and assigned developer.
- **Developer** — sees only projects assigned to that developer, reviews the project brief and saved requirement versions, and can send team discussion messages. Developers cannot edit requirements, confirm versions, negotiate the budget, or send quotations.

Public registration creates client accounts only. Admin and developer accounts must be created through a trusted staff process; see [Creating staff accounts](#creating-staff-accounts).

## Open and navigate the UI

Start the backend and frontend using the [setup instructions](#setup), then open the app:

- [Open the workspace](http://localhost:5173/) — after sign-in, this is the role-aware project dashboard.
- [Sign in](http://localhost:5173/login)
- [Create a client account](http://localhost:5173/register)
- [Verify an account or sign-in](http://localhost:5173/verify-otp) — enter the six-digit code emailed by the app.

After signing in, use the left **Ideas** list (clients) or **Your projects** list (admins and developers) to open a project. The available controls depend on the signed-in role; there are not separate dashboard URLs for each role. The profile menu links to [Services](http://localhost:5173/service), [Contact](http://localhost:5173/contact), and [About](http://localhost:5173/about); select **Back to workspace** to return.

The workspace adapts to phone, tablet, and desktop screens. On a phone, the project list and project details stack vertically; choose a project from the list to view its workspace.

## Client guide: create and refine an idea

1. Use [Create a client account](http://localhost:5173/register), enter your name, email, and password, and verify your email with the code sent to you. Sign in at [the login page](http://localhost:5173/login).
2. In **Ideas**, select **New idea**. Enter an idea name, choose a website type, and explain what you want to build. Examples of website types include a business website, online store, portfolio, booking service, or web application.
3. Choose a scope level — **Basic**, **Medium**, or **Advanced**. Review the suggested features and their descriptions, and select at least one feature. These suggestions are starting points: describe the specific behavior, users, and expected results in the idea description and team discussion.
4. Enter your budget offer and, optionally, a note explaining assumptions or priorities. Select **Create idea**. The idea appears in your list and is shared with the admin team.
5. Open the idea to review its project brief, active features, budget discussion, version area, and team messages. Use the discussion to clarify requirements or respond to the admin.
6. When the admin sends a counter offer, review the amount and notes. You can send a re-counter offer and discuss it. When you accept the current amount, select **Agree to this amount**. The budget is agreed only after both the client and admin confirm the same current offer.
7. Review the latest requirement version shown under **Current version**. Select **History** to expand older versions. Ask questions or request changes in the team discussion; the admin updates the active feature list and saves a new version.
8. The admin emails the quotation to you and the assigned developer after requirements are confirmed. If the email does not appear, check spam/junk and ask the Triovex Ltd team to review the displayed delivery error/status. A mail server acceptance is not a guarantee of inbox delivery.

## Admin guide: plan, agree, and assign

1. Sign in with an admin account. The **Your projects** list includes projects from all clients; select a project to open its shared workspace.
2. Review the idea name, website type, scope level, description, client-selected features, offer amount, and offer note. The suggested feature descriptions explain the intended feature behavior; use the discussion to clarify anything that is underspecified.
3. To refine scope, use **Add a feature**, **Edit**, or **Remove**. Removed features are excluded from the active scope but retained in version history. After making requirement changes, select **Save new requirement version**. A version is a snapshot of the active features and includes tags for added, modified, and removed requirements. The UI shows the newest version first; older versions are tucked under **History**.
4. To negotiate the budget, review the client offer and use **Send counter offer** with an amount and note. The client can re-counter after an admin counter offer. Either party can confirm the current amount; the deal becomes agreed only when both the client and admin confirm that offer. Discuss scope or amount changes before confirming.
5. In **Assign developer**, choose a user with the `developer` role and select **Assign developer**. The API rejects users without that role. A developer must be assigned before sending a quotation.
6. Confirm the requirement version that the quotation should cover. In **Quotation**, select a confirmed version, enter **Developer cost** and **Other costs**, and add any quotation notes. The total must be below the agreed budget when an agreed budget exists; it cannot equal the agreed budget.
7. Select **Email quotation to client & developer**. The client email contains the project brief, client-submitted information, confirmed requirements, and costs. The developer receives a separate email with the same quotation details plus developer contact details; the client email does not disclose developer contact details. Review the inline error/status if delivery fails or is only partially accepted.

The current interface provides developer assignment but does not include staff account creation. See [Creating staff accounts](#creating-staff-accounts).

## Developer guide: review assigned work

1. Sign in with the developer account provided by the Triovex Ltd administrator. Developers are not able to create an account through public client registration.
2. Open a project from **Your projects**. Only projects assigned to your developer account are listed.
3. Review the project name, type, scope, description, active features, and **Current version**. The current version is visible by default; select **History** to expand older snapshots and their change tags.
4. Review the quotation email for the confirmed scope and cost breakdown. Developer contact details are included in the developer email, not in the client’s copy.
5. Use **Discussion** to message the admin about questions or proposed requirement changes. Requirement editing, budget negotiation, version confirmation, developer assignment, and quotation sending are admin/client workflows and are not available to the developer.

## End-to-end project workflow

```text
Client creates an idea and submits features + budget offer
        ↓
Admin reviews the brief, clarifies details, and updates the feature scope
        ↓
Admin saves a requirement snapshot; client and admin discuss/confirm the budget
        ↓
Admin confirms the requirement version and assigns a developer
        ↓
Admin prepares and emails the quotation to client and developer separately
        ↓
Client, admin, and assigned developer use the project discussion to coordinate
```

The main UI sections are **Current features** (the live scope), **Budget discussion** (offers and confirmations), **Current version / History** (saved requirement snapshots), **Assign developer** and **Quotation** (admin-only controls), and **Discussion** (shared project messages). Only the current requirement version is expanded by default; use **History** to show previous versions.

## Architecture

```text
Browser
 React + Vite frontend
 ├─ React Router UI
 └─ Axios API client (cookie credentials)
        │ /api
        ▼
 Express API
 ├─ /api/auth     registration, OTP, sessions
 └─ /api/projects projects, requirements, budgets, discussions, quotations
        │
        ├─ MongoDB via Mongoose
        └─ SMTP/Gmail via Nodemailer
```

### Repository map

| Path | Responsibility |
|---|---|
| `frontend/src/App.jsx` | Role-aware screens, forms, project workflows, and navigation |
| `frontend/src/api/client.js` | Axios base URL, cookie credentials, and unauthorized-session event |
| `frontend/src/style.css` | Shared components and responsive layouts |
| `frontend/public/` | Static frontend assets, including the Triovex Developers logo |
| `backend/server.js` | Express setup, CORS allowlist, route mounts, database startup, and error handling |
| `backend/routes/` | HTTP methods, paths, authentication, and role gates |
| `backend/controllers/` | Authentication, project, negotiation, versioning, and quotation logic |
| `backend/models/` | Mongoose schemas for users, projects, features, versions, discussions, quotations, and revoked tokens |
| `backend/middleware/auth.js` | JWT session validation and role authorization |
| `backend/utils/mailer.js` | OTP/quotation email formatting and SMTP transport |

## Setup

### Prerequisites

- Node.js 18, 20, or 22+ and npm (Node.js 20 LTS recommended)
- MongoDB (local or hosted)
- An SMTP account for verification and quotation email

### 1. Configure and run the backend

From the repository root, configure the backend. In PowerShell:

```powershell
Set-Location backend
npm install
if (-not (Test-Path .env)) { Copy-Item .env.example .env }
```

macOS/Linux:

```bash
cd backend
npm install
[ -f .env ] || cp .env.example .env
```

Edit `backend/.env` with the values described in [Configuration](#configuration). Never commit this file.

Start the API from the `backend/` directory:

```bash
npm run dev
```

The API listens on `http://localhost:5000` by default and exposes a health response at `/`.

### 2. Install and run the frontend

In a second terminal, from the repository root. PowerShell:

```powershell
Set-Location frontend
npm install
npm run dev
```

macOS/Linux:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`. Vite proxies `/api` requests to the local backend at `http://localhost:5000`.

### Configuration

#### Backend environment

| Variable | Required | Default / purpose |
|---|---:|---|
| `PORT` | No | API port; defaults to `5000` |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Long, private random value used to sign sessions and HMAC OTP data |
| `NODE_ENV` | No | Set to `production` in production to enable `Secure` and cross-site auth cookies |
| `EMAIL_USER`, `EMAIL_PASS` | For Gmail | Gmail address and Google App Password; do not use a normal account password |
| `SMTP_HOST` | For non-Gmail SMTP | Selects a custom SMTP transport |
| `SMTP_PORT` | No | Custom SMTP port; defaults to `587` |
| `SMTP_SECURE` | No | Custom SMTP TLS mode; defaults to `true` when the port is `465`, otherwise `false` |
| `SMTP_USER`, `SMTP_PASS` | For custom SMTP | Credentials for the configured SMTP provider |

When `SMTP_HOST` is set, the mailer prefers `SMTP_USER`/`SMTP_PASS` and falls back to the `EMAIL_*` names. Without `SMTP_HOST`, it uses Gmail service mode and prefers `EMAIL_USER`/`EMAIL_PASS`. Legacy lowercase `email_user` and `email_pass` are also recognized.

For Gmail, enable 2-Step Verification and create an App Password. Keep all mail and database credentials in the backend environment; frontend variables are public at build time.

#### Frontend environment

| Variable | Purpose |
|---|---|
| `VITE_API_URL` | API base URL. Production uses `https://requirement-quotation-system-hm8d-i32vkplnp-paradox16.vercel.app/api`; local development can leave it unset to use the Vite `/api` proxy. |

For local development or when using a different API deployment, set `VITE_API_URL`:

```env
VITE_API_URL=https://your-backend-host.example/api
```

Restart Vite after changing its configuration or local environment. A production frontend must be rebuilt after changing `VITE_API_URL`.

## API reference

The API is JSON-based. Project routes require a valid session cookie; the frontend Axios client sends cookies with requests. Role and project-ownership checks are enforced by the API in addition to the controls shown in the UI.

`GET /` is a health check and returns `{ "message": "Requirement & Quotation API is running" }`.

### Authentication

| Method | Path | Access | Behavior / body |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | `{ "name": "...", "email": "...", "password": "..." }`. Creates a client account and starts email verification. Password must be at least 8 characters. |
| `POST` | `/api/auth/login` | Public | `{ "email": "...", "password": "..." }`. Verified users receive a session cookie; unverified users receive a verification challenge. |
| `POST` | `/api/auth/verify-otp` | Public | `{ "email": "...", "otp": "123456", "challengeToken": "..." }`. Verifies the active challenge and creates a session. |
| `POST` | `/api/auth/resend-otp` | Public | `{ "email": "...", "challengeToken": "..." }`. Resends the code and rotates the challenge token. |
| `GET` | `/api/auth/me` | Optional session | Returns `{ "user": ... }` for a valid session or `{ "user": null }` when signed out. |
| `POST` | `/api/auth/logout` | Signed-in user | Revokes the current token and clears the session cookie. |

Verification codes contain six digits, expire after 10 minutes, allow at most five attempts, and can be resent once per minute. The resend response provides a new challenge token; use the latest token for subsequent verification.

### Projects and collaboration

All routes below are mounted under `/api/projects`. Every endpoint requires a valid session; the table shows additional role and ownership restrictions.

| Method | Path | Access | Behavior / body |
|---|---|---|---|
| `GET` | `/api/projects` | Any signed-in role | Admin gets all projects; clients get their own; developers get projects assigned to them. |
| `GET` | `/api/projects/suggestions/:level` | Any signed-in role | Returns feature suggestions for `Basic`, `Medium`, or `Advanced`. |
| `GET` | `/api/projects/developers` | Admin | Lists developer accounts for assignment. |
| `GET` | `/api/projects/:id/budget-suggestions` | Owning client | Returns contextual message suggestions for the budget discussion. |
| `POST` | `/api/projects` | Client | Creates an idea. Requires `title`, `level`, `websiteType`, `selectedFeatures` (one or more valid suggestions), and `offerAmount`; accepts `description` and `offerNotes`. |
| `GET` | `/api/projects/:id` | Admin, owning client, assigned developer | Returns the project plus active features, version history, discussions, and quotation. |
| `PATCH` | `/api/projects/:id/counter-offer` | Admin | `{ "amount": 5000, "notes": "..." }`. Sends or updates the admin counter offer when it is the admin’s turn. |
| `PATCH` | `/api/projects/:id/client-counter-offer` | Owning client | `{ "amount": 4500, "notes": "..." }`. Sends a re-counter offer after an admin counter. |
| `POST` | `/api/projects/:id/budget/confirm` | Admin or owning client | Confirms the current offer for that party. The deal is agreed only after both confirm. |
| `POST` | `/api/projects/:id/developer` | Admin | `{ "developerId": "<user id>" }`. Assigns a user who has the developer role. |
| `POST` | `/api/projects/:id/features` | Admin | `{ "title": "...", "description": "..." }`. Adds a requirement feature. |
| `PATCH` | `/api/projects/:id/features/:featureId` | Admin | Accepts `title` and/or `description` to edit an active feature. |
| `DELETE` | `/api/projects/:id/features/:featureId` | Admin | Marks the feature removed; it remains available to version history. |
| `POST` | `/api/projects/:id/versions` | Admin | `{ "note": "..." }` (optional). Saves the active feature snapshot and change tags. |
| `POST` | `/api/projects/:id/versions/:versionId/confirm` | Admin | Confirms a saved requirement version. |
| `POST` | `/api/projects/:id/discussions` | Admin, owning client, assigned developer | `{ "message": "..." }`. Adds a message to the project discussion. |
| `POST` | `/api/projects/:id/quotation` | Admin | `{ "version": 1, "items": [{ "description": "Development", "amount": 3000 }], "notes": "..." }`. Uses a confirmed version and requires an assigned developer. |

Quotation totals must be below the agreed budget when a budget has been agreed. The client and developer receive separate messages; developer contact details are not included in the client’s copy. If one or more emails are rejected, the API reports a delivery error and records any accepted recipients.

### Feature suggestion catalogue

`GET /api/projects/suggestions/:level` returns the following names with descriptions. Suggestions help clients describe a scope; selecting one does not implement that product capability.

| Level | Suggestions |
|---|---|
| **Basic** | User registration and login; Responsive user interface; Basic dashboard; Contact form; User profile management; Email notifications; File upload; Search and filtering; Data export; Admin panel |
| **Medium** | Role-based access control; Admin dashboard; Search and filtering; Email notifications; Data reports; Team and permission management; Document management; Activity history; Calendar and scheduling; Payment processing; Automated workflows; Multi-language support |
| **Advanced** | Payment gateway integration; Real-time notifications; Analytics dashboard; Audit logs; Third-party API integration; Advanced security; Live chat and collaboration; AI-powered recommendations; Multi-tenant architecture; Advanced reporting; Workflow automation; High-availability infrastructure; Single sign-on (SSO); Data warehouse integration |

### Example project request

Valid `level` values are `Basic`, `Medium`, and `Advanced`. Valid `websiteType` values are `Business website`, `E-commerce store`, `Portfolio`, `Landing page`, `Blog / publication`, `Education / e-learning`, `Community / membership`, `Booking / services`, `Web application`, and `Other`. The selected features must be titles returned by the suggestions endpoint for that level. Budget amounts must be finite and at least zero; offer notes are limited to 1,000 characters.

```json
{
  "title": "Client booking portal",
  "description": "Let customers request and manage appointments.",
  "level": "Basic",
  "websiteType": "Web application",
  "selectedFeatures": ["Responsive user interface", "Contact form"],
  "offerAmount": 5000,
  "offerNotes": "Initial estimate; scope can be refined."
}
```

### Common response codes

| Status | Meaning |
|---|---|
| `200` / `201` | Request completed (or resource created) |
| `400` | Invalid input or workflow precondition not met |
| `401` | Missing/invalid session for a protected endpoint, or invalid login credentials |
| `403` | Role or project-ownership check denied access |
| `404` | Project, feature, developer, or version not found |
| `409` | Workflow conflict, such as responding out of turn or an already-agreed budget |
| `429` | OTP retry cooldown or attempt limit reached |
| `500` | Unexpected server or database error |
| `502` | One or more quotation emails were not accepted by the configured mail provider |

Logged-out session tokens are stored as SHA-256 hashes in `TokenBlacklist` until expiry; MongoDB removes expired entries using a TTL index.

## Data model

| Collection | Purpose |
|---|---|
| `User` | Name, unique email, bcrypt password hash, role (`client`, `admin`, `developer`), verification state, and private OTP challenge fields |
| `Project` | Client brief, scope level, website type, client/admin offers, current budget negotiation, assigned developer, status, and current version |
| `Feature` | A project requirement with `active` or `removed` state and creator |
| `RequirementVersion` | Numbered snapshot of active features, change tags, optional note, and confirmation metadata |
| `Discussion` | Project message with sender and timestamp |
| `Quotation` | Unique quotation number, confirmed version, itemized costs, total, notes, and delivery status |
| `TokenBlacklist` | SHA-256 token hash and expiry date; TTL index removes expired records |

Important project statuses are `submitted`, `discussion`, `confirmed`, `in-progress`, and `completed`. Requirement removal is soft deletion so snapshots can explain what changed.

## Security and deployment

### Application security behavior

- Passwords are hashed with bcrypt; session JWTs are stored in an HTTP-only cookie and expire after seven days.
- The session cookie is HTTP-only, named `token`, and expires after seven days. Production uses `SameSite=None; Secure` for cross-origin HTTPS API requests; local development uses `SameSite=Lax`.
- Axios sends credentials on every API request. The API disables caching for `/api/auth/me`, and checks the exact `Origin` on cookie-authenticated state-changing requests.
- OTP values are short-lived, attempt-limited, and stored as HMAC hashes; the active challenge token is required to verify or resend.
- Project routes validate role and project ownership/assignment on the server. Hiding a button in React is not an authorization control.
- CORS uses an explicit origin allowlist in `backend/server.js`. Add the exact deployed frontend origin there when hosting on a new domain.
- Do not put database, JWT, or SMTP secrets in `frontend/.env` or any `VITE_*` variable; Vite exposes frontend variables in the built client.

### Production checklist

1. Use managed MongoDB with a restricted network policy and a production connection string.
2. Set `MONGO_URI` and a strong unique `JWT_SECRET` in the backend's secret manager. Vercel supplies `NODE_ENV=production` for production deployments; verify that value so production cookies are secure.
3. Configure Gmail with an App Password or configure the SMTP host, port, secure mode, and credentials for the chosen provider.
4. Deploy the frontend to Vercel with `frontend/` as its Root Directory. Its production build uses `VITE_API_URL` from `frontend/.env.production` to call the backend directly.
5. Deploy the backend to Vercel with `backend/` as its Root Directory and make the production deployment publicly accessible; Vercel Deployment Protection must not intercept browser API requests.
6. The backend CORS allowlist includes the exact production frontend origin and `http://localhost:5173`. Keep credentialed CORS enabled only for these trusted origins.
7. Use HTTPS. The backend sets an HTTP-only, Secure cookie with `SameSite=None`; Axios sends it using `withCredentials`.
8. Create admin/developer users through a trusted staff process. Do not expose public role selection.

The current CORS allowlist is configured in source, not loaded from an environment variable. Review and update it for each deployment.

### Deploying the backend on Render

1. Create a Render **Web Service** for this repository and set **Root Directory** to `backend/`.
2. Use `npm ci` as the build command and `npm start` as the start command.
3. Add `NODE_ENV=production`, `MONGO_URI`, `JWT_SECRET`, and the email credentials in the Render environment settings. Render supplies `PORT`; do not hard-code it.
4. Set the Render health check path to `/`. The API returns a small health response there.
5. Choose a Render region close to the MongoDB deployment to reduce database round-trip time. Use an SMTP provider with a nearby mail endpoint where possible.
6. Add the deployed frontend's exact origin to `allowedOrigins` in `backend/server.js`, then redeploy.

### Deploying the backend on Vercel

1. Create a separate Vercel project with the repository's `backend/` directory as its Root Directory.
2. Set `MONGO_URI` and `JWT_SECRET`. Vercel supplies `NODE_ENV=production` on Production; verify the runtime value. Configure email credentials if registration or quotation emails are enabled.
3. Keep `backend/vercel.json` routing requests to `server.js`. That file exports the Express app and only calls `app.listen()` for local direct execution. It mounts auth once at `/api/auth`; do not add a second `/api` prefix.
4. `backend/config/db.js` caches an in-flight connection and reuses the established MongoDB connection across serverless invocations in a warm function.
5. In the backend Vercel project, turn off Deployment Protection for the public production API (or otherwise make the production API publicly callable). Protected deployment requests are answered by Vercel before Express and cannot be fixed by Express CORS code.
6. Set `VITE_API_URL=https://requirement-quotation-system-hm8d-i32vkplnp-paradox16.vercel.app/api` in the frontend Vercel project's Production environment and redeploy. The checked-in `frontend/.env.production` provides the same URL for production builds.
7. The frontend Axios instance uses `withCredentials: true`. Production cookies use `HttpOnly`, `Secure`, and `SameSite=None`; CORS allows the exact frontend origin with credentials.

The backend reuses a small MongoDB connection pool and pooled SMTP connections. Quotation messages to the client and developer are sent concurrently. These changes reduce application and connection overhead, but cannot eliminate provider latency. Verify the selected Render plan permits outbound SMTP on your provider's port; if it does not, use a mail provider with a supported HTTP API (the current mailer uses SMTP). Plans that spin down idle services can still have a platform cold start on the next request; use an always-on instance to avoid idle spin-down rather than relying on application code to keep it warm.

## Troubleshooting

| Symptom | Checks |
|---|---|
| `404` on `/auth/login` or `/auth/register` | The API paths include `/api` (for example `/api/auth/login`). Verify the backend Vercel project uses `backend/` as its Root Directory and that `backend/vercel.json` routes to `server.js`. |
| `/api/auth/me` returns `{ "user": null }` | This is the expected response when there is no valid session. Sign in to obtain a session cookie. |
| Protected project API returns `401` | First check whether Vercel Deployment Protection intercepted the request. Otherwise confirm the `token` cookie is stored for the backend origin, Axios includes credentials, and the API returned a normal JSON authentication response. |
| CORS error | Confirm the frontend origin exactly matches an entry in `allowedOrigins`; scheme, hostname, and port must match. Confirm the preflight reaches Express rather than a Vercel protection page. |
| Backend exits during startup | Check MongoDB availability and `MONGO_URI`, then review the backend terminal for the connection error. |
| Verification or quotation email does not arrive | Check SMTP host/port/TLS/credentials, the backend logs, and the recipient’s spam folder. Provider acceptance does not guarantee inbox delivery. |
| Frontend shows stale settings after an environment change | Restart Vite during development; rebuild and redeploy after changing frontend configuration. |

## Creating staff accounts
Public registration intentionally always creates `client` accounts. Create trusted staff accounts manually in MongoDB or with a protected internal admin workflow. Example MongoDB document:
```js
{ name: "Triovex Ltd Admin", email: "admin@example.com", password: "<bcrypt hash>", role: "admin" }
```
Never expose a public endpoint that lets users choose `admin` or `developer` roles.

## Known limitations

- This repository has no staff-management screen, password-reset flow, or public admin/developer registration.
- Scope-level feature suggestions are guidance text; they do not implement the suggested third-party integrations or product capabilities.
- Project and discussion lists are not paginated; the workspace refreshes project data periodically.
- Editing a feature title uses a browser prompt rather than a dedicated dialog.
- There are no automated test scripts in the package manifests. The available scripts are listed below.
- Before production, add rate limiting, broader request validation, audit logging, pagination, transactional version creation, and appropriate CSRF protection for the chosen deployment topology.

## Development scripts

| Directory | Command | Description |
|---|---|---|
| `backend/` | `npm run dev` | Start the API with Nodemon |
| `backend/` | `npm start` | Start the API with Node.js |
| `frontend/` | `npm run dev` | Start the Vite development server |
| `frontend/` | `npm run build` | Create the production bundle in `frontend/dist/` |
