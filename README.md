# MyLife - Personal Life Manager

---

## Android Mobile App (Full-Stack)

```{=html}
<p align="center">
```

`<strong>`{=html}Your life, organized in one
place.`</strong>`{=html}`<br/>`{=html} An all-in-one personal assistant
with an Android application and a cloud-backed REST API.

```{=html}
</p>
```

```{=html}
<p align="center">
```

![Android](https://img.shields.io/badge/Platform-Android-3DDC84?logo=android&logoColor=white)
![Kotlin](https://img.shields.io/badge/Android-Kotlin%20%2B%20Compose-7F52FF)
![Backend](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?logo=nodedotjs&logoColor=white)
![Database](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)

```{=html}
</p>
```

MyLife is an all-in-one personal assistant designed to help users manage
everyday responsibilities from one place. It combines productivity,
planning, finance, personal writing and document organization in a
modern Android experience.

This repository contains the Android application, Node.js backend and
project documentation.

## Contents

- [Overview](#overview)
- [Features](#features)
- [Technology stack](#technology-stack)
- [Architecture](#architecture)
- [Repository structure](#repository-structure)
- [Android application](#android-application)
- [Backend application](#backend-application)
- [Authentication and security](#authentication-and-security)
- [Data and storage](#data-and-storage)
- [API conventions](#api-conventions)
- [Local setup](#local-setup)
- [Environment variables](#environment-variables)
- [Running the project](#running-the-project)
- [Testing](#testing)
- [Deployment](#deployment)
- [Development stages](#development-stages)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

MyLife is built around connected personal-management modules. Users sign
in to their own account and manage tasks, reminders, events, goals,
habits, finances, notes, journal entries and documents.

### Product principles

- One place for everyday personal workflows.
- User-scoped data and account separation.
- Cloud-backed application data.
- Mobile-first Android experience.
- Consistent Material 3 Expressive design.
- Clear loading, empty, success and error states.
- Secure email/password account access.

## Features

The following describes the complete product feature scope, including
Stage 5 (Notes, Journal and Documents).

### 1. Authentication and account access

- Email and password registration and login.
- Email OTP verification.
- Forgot-password and password-reset flows.
- JWT access and refresh token authentication.
- Authenticated API requests.
- Logout and session management.
- Multiple independent user accounts.

Google Sign-In is intentionally excluded from the current scope.

### 2. Dashboard

- Central overview of personal activity.
- Quick access to feature modules.
- At-a-glance productivity information.
- A unified starting point for daily planning.

### 3. Task management

- Create, view, edit and delete tasks.
- Track task status and priority.
- Organize everyday work.
- Review pending and completed tasks.

### 4. Reminders and notifications

- Create and manage reminders.
- Schedule reminder dates and times.
- Receive notification updates.
- Backend reminder scheduling.

### 5. Calendar and events

- View personal events by date.
- Create and edit events.
- Organize upcoming commitments.
- Keep planned activities in one calendar workflow.

### 6. Expense tracking and finance

- Record income and expenses.
- Organize transactions by category.
- View transaction details.
- Manage finance categories.
- Review financial analytics and summaries.

### 7. Goal tracking

- Create and manage goals.
- Define targets and track progress.
- View goal details.
- Update progress over time.

### 8. Habit tracking

- Create and manage habits.
- Record habit activity.
- Review habit details and consistency.
- Track progress through habit logs.

### 9. Notes

- Create, view, edit and delete notes.
- Keep useful information in a personal workspace.
- Search and organize notes.
- Quickly revisit saved information.

### 10. Journal

- Create daily journal entries.
- Browse entries over time.
- Revisit and edit previous entries.
- Keep personal reflections separate from general notes.

### 11. Documents

- Upload and store personal documents.
- Browse document records.
- View document details and metadata.
- Retrieve or download stored files.
- Delete documents when no longer needed.

### 12. Profile and settings

- View and edit profile information.
- Manage application preferences.
- Configure light, dark and system theme preferences.
- Configure supported timezone, currency and date-format preferences.
- Manage notification preferences.

### 13. Devices and sessions

- Register and view devices associated with an account.
- Review session information.
- Manage device records.
- Sign out of active sessions where supported by the backend.

> This README documents the intended complete product scope. Verify
> individual workflows against the current code and API before treating
> them as production-ready.

## Technology stack

---

Area Technology

---

Android language Kotlin

Android UI Jetpack Compose

Design system Material 3 Expressive

Android architecture Feature-oriented, ViewModel-based

Async work Kotlin Coroutines and Flow

Navigation Navigation Compose

Dependency injection Hilt

Networking Retrofit and OkHttp

Serialization Kotlin serialization

Secure local token storage DataStore and Android
Keystore-backed encryption

Backend runtime Node.js

Backend language JavaScript

Backend framework Express

Database MongoDB

ODM Mongoose

Authentication JWT access and refresh tokens

Email delivery Nodemailer

File uploads Multer-based upload handling

API documentation Swagger / OpenAPI configuration

---

Dependency versions are maintained in the Android Gradle version catalog
and backend `package.json` / lockfile.

## Architecture

MyLife follows a client-server architecture.

```text
┌─────────────────────────────────────────────┐
│              Android application            │
│                                             │
│  Jetpack Compose UI                         │
│       ↓                                     │
│  ViewModels + UI State                      │
│       ↓                                     │
│  Repositories                               │
│       ↓                                     │
│  Retrofit / OkHttp                          │
│       ↓                                     │
│  Secure token storage                       │
└─────────────────────┬───────────────────────┘
                      │ HTTPS / JSON REST API
                      ▼
┌─────────────────────────────────────────────┐
│               Node.js backend               │
│                                             │
│  Express routes                             │
│       ↓                                     │
│  Validation + authentication middleware     │
│       ↓                                     │
│  Controllers / services                     │
│       ↓                                     │
│  Mongoose models                            │
│       ↓                                     │
│  MongoDB                                    │
│                                             │
│  Email • File storage • Token service        │
│  Reminder scheduler                         │
└─────────────────────────────────────────────┘
```

### Android request flow

1.  A Compose screen displays state and collects user actions.
2.  The screen calls its ViewModel.
3.  The ViewModel launches coroutine work and updates observable state.
4.  The repository calls the Retrofit API service.
5.  The network layer attaches authentication credentials when required.
6.  The backend validates and authorizes the request.
7.  The result flows back to the ViewModel and the UI is updated.

### Backend request flow

1.  Express receives an HTTP request.
2.  Route middleware validates and authenticates it where required.
3.  A controller delegates work to the appropriate service or model.
4.  Mongoose reads or updates MongoDB.
5.  The API returns a JSON response.
6.  Central error middleware handles unexpected failures.

## Repository structure

```text
MyLife App/
│
├── README.md
├── documentation/
│
├── mylife-android/
│   ├── app/
│   │   └── src/
│   │       ├── main/
│   │       │   ├── java/com/mylife/app/
│   │       │   │   ├── core/
│   │       │   │   │   ├── common/
│   │       │   │   │   ├── datastore/
│   │       │   │   │   ├── designsystem/
│   │       │   │   │   ├── navigation/
│   │       │   │   │   └── network/
│   │       │   │   ├── data/
│   │       │   │   │   ├── local/
│   │       │   │   │   ├── model/
│   │       │   │   │   ├── remote/
│   │       │   │   │   └── repository/
│   │       │   │   ├── di/
│   │       │   │   ├── domain/
│   │       │   │   │   ├── model/
│   │       │   │   │   ├── repository/
│   │       │   │   │   └── usecase/
│   │       │   │   ├── feature/
│   │       │   │   │   ├── auth/
│   │       │   │   │   ├── calendar/
│   │       │   │   │   ├── devices/
│   │       │   │   │   ├── documents/
│   │       │   │   │   ├── finance/
│   │       │   │   │   ├── goals/
│   │       │   │   │   ├── habits/
│   │       │   │   │   ├── home/
│   │       │   │   │   ├── journal/
│   │       │   │   │   ├── notes/
│   │       │   │   │   ├── notifications/
│   │       │   │   │   ├── onboarding/
│   │       │   │   │   ├── profile/
│   │       │   │   │   ├── reminders/
│   │       │   │   │   ├── settings/
│   │       │   │   │   └── tasks/
│   │       │   │   ├── ui/theme/
│   │       │   │   ├── MainActivity.kt
│   │       │   │   ├── MyLifeApp.kt
│   │       │   │   └── MyLifeApplication.kt
│   │       │   └── res/
│   │       ├── test/
│   │       └── androidTest/
│   ├── gradle/
│   ├── build.gradle.kts
│   └── settings.gradle.kts
│
└── mylife-backend/
    ├── src/
    │   ├── config/
    │   ├── docs/
    │   ├── jobs/
    │   ├── middleware/
    │   ├── modules/
    │   │   ├── auth/
    │   │   ├── categories/
    │   │   ├── dashboard/
    │   │   ├── devices/
    │   │   ├── documents/
    │   │   ├── events/
    │   │   ├── goals/
    │   │   ├── habits/
    │   │   ├── journal/
    │   │   ├── notes/
    │   │   ├── notifications/
    │   │   ├── reminders/
    │   │   ├── tasks/
    │   │   ├── transactions/
    │   │   ├── users/
    │   │   ├── crud.routes.js
    │   │   └── crud.schemas.js
    │   ├── services/
    │   │   ├── email/
    │   │   ├── storage/
    │   │   └── token/
    │   ├── utils/
    │   ├── app.js
    │   └── server.js
    ├── storage/
    ├── tests/
    ├── postman/
    ├── scripts/
    └── package.json
```

This is a high-level map based on the current project organization.
Feature folders may contain additional files as development continues.

## Android application

**Application package:** `com.mylife.app`

The Android project separates shared infrastructure from feature
modules.

### Shared layers

- `core/network`: API configuration, Retrofit service, authentication
  interceptor, token authenticator and network result handling.
- `core/navigation`: application destinations and navigation graph.
- `core/datastore`: persistent application preferences.
- `core/designsystem`: reusable UI components, theme and typography.
- `data/local`: local app data such as authentication tokens.
- `data/remote`: remote API definitions.
- `data/repository`: shared data access.
- `domain`: domain models, repository contracts and use cases.
- `di`: dependency injection.
- `ui/theme`: color, shape, typography and Material theme.

### Feature organization

A feature can contain:

- `data/model`: request and response models.
- `data`: repository implementation and remote data access.
- Compose screens and presentation components.
- A ViewModel for screen state and user actions.
- UI state for loading, content, errors and action feedback.

### UI standards

Screens should consistently provide:

- Initial loading and refresh states.
- Skeleton placeholders where useful.
- Helpful empty states.
- Clear error messages and retry actions.
- Disabled controls during submissions.
- Button-level loading indicators.
- Responsive layouts and correct scrolling.
- Accessible labels and touch targets.
- Light and dark theme support.

## Backend application

The backend lives in `mylife-backend/` and exposes REST APIs to the
Android app.

### Backend responsibilities

- Authentication and account management.
- User-scoped CRUD operations.
- Request validation.
- Database persistence.
- Email OTP delivery.
- Refresh-token lifecycle management.
- Document upload and storage.
- Reminder scheduling.
- Centralized logging and error handling.
- API documentation.

### Backend modules

---

Module Responsibility

---

`auth` Registration, login, OTP
verification, password flows and
tokens

`users` Profile, preferences and account
operations

`dashboard` Dashboard overview data

`tasks` Task records

`reminders` Reminder records and scheduling

`notifications` Notification records and APIs

`events` Calendar event data

`transactions` Finance transactions and analytics

`categories` Transaction categories

`goals` Goal records and progress

`habits` Habits and habit logs

`notes` Personal notes

`journal` Journal entries

`documents` Document metadata, upload and
retrieval

`devices` Registered devices and device
management

---

Some modules use shared CRUD route/schema utilities; others have
dedicated controllers, services, validation and route files.

### Supporting services

- `config/`: environment, database, logger and Swagger configuration.
- `middleware/`: authentication, validation, error and not-found
  handling.
- `services/email/`: Nodemailer transport and email templates.
- `services/storage/`: file storage implementation.
- `services/token/`: token utilities.
- `jobs/`: background jobs such as reminder scheduling.
- `utils/`: shared application helpers.

## Authentication and security

The current authentication scope uses email/password authentication with
email OTP verification.

### Token flow

- The backend issues access and refresh tokens after successful
  authentication.
- The Android client stores tokens using its secure local
  token-storage implementation.
- Authenticated API requests send the access token.
- The refresh-token mechanism supports renewing expired access tokens.
- Logout clears local authentication data and requests server-side
  session revocation where supported.

### Security practices

- Keep secrets in environment variables, never in source control.
- Use HTTPS in deployed environments.
- Hash passwords on the backend.
- Store refresh tokens securely on the server, preferably as hashes.
- Validate and authorize every user-owned resource on the backend.
- Enforce file-upload size and type restrictions.
- Never log passwords, OTPs or access/refresh tokens.
- Rate-limit authentication and OTP endpoints.
- Use least-privilege database and storage credentials.
- Keep dependencies updated.

The Android app must never contain MongoDB credentials, SMTP credentials
or JWT signing secrets.

## Data and storage

### MongoDB

MongoDB is the primary application database. Mongoose models represent
user and feature data.

Feature records should be associated with their owning user. Backend
queries and mutations must enforce ownership so one account cannot
access another account's private records.

### Document files

The documents module manages document metadata and file operations. The
project includes a storage service and a local document storage
directory for development.

For production, use durable private object storage or an equivalent
managed service rather than relying on an ephemeral server filesystem.
Protect file access with authorization checks.

### Android local storage

Local storage is used for application preferences and secure
authentication state. Primary personal data is cloud-backed through the
API.

## API conventions

**Base API prefix:** `/api/v1`

The Android application communicates with the backend through Retrofit.

HTTP method Purpose

---

`GET` Retrieve records
`POST` Create a record or perform an action
`PATCH` Partially update a resource
`PUT` Replace a resource where supported
`DELETE` Delete a resource

Example response:

```json
{
  "success": true,
  "message": "Request completed successfully",
  "data": {}
}
```

List endpoints may also include a `results` field. The exact schema is
defined by each backend route and should be mirrored by its Android
response model.

Swagger configuration is located under `src/config/swagger.js`; use the
generated API documentation and route definitions as the source of truth
for endpoint paths, request bodies and response models.

## Local setup

### Prerequisites

- Git
- Node.js (supported LTS release)
- npm
- MongoDB Community Server or a MongoDB deployment
- Android Studio
- Android SDK and an Android emulator
- JDK version required by the Android Gradle configuration
- VS Code or another backend editor

### Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd "MyLife App"
```

Replace the placeholder with the actual GitHub repository URL.

### Backend setup

```bash
cd mylife-backend
npm install
```

Create a `.env` file in `mylife-backend/`, configure it as described
below, start MongoDB and run:

```bash
npm run dev
```

The configured development port is `5000`, with API prefix `/api/v1`.
Check `package.json` for the exact scripts available in your checkout.

### Android setup

1.  Open `mylife-android/` in Android Studio.
2.  Allow Gradle sync to finish.
3.  Configure the development API base URL.
4.  Start an emulator or connect a physical device.
5.  Run the Android `app` configuration.

## Environment variables

Create `mylife-backend/.env` locally. Do not commit it.

Example development configuration:

```dotenv
# Application
NODE_ENV=development
PORT=5000
API_PREFIX=/api/v1

# Database
MONGODB_URI=mongodb://127.0.0.1:27017/mylife_db

# JWT - replace both values with long, random secrets
JWT_ACCESS_SECRET=replace_with_a_secure_random_secret
JWT_REFRESH_SECRET=replace_with_another_secure_random_secret

JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Email - configure with your SMTP provider
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@example.com
SMTP_PASS=your_email_app_password
EMAIL_FROM=MyLife <your_email@example.com>
```

The exact required variable names must match `src/config/environment.js`
and the email transport implementation. Add any additional required
variables from those files. Never use example secrets in a real
deployment.

## Running the project

### Start MongoDB

Ensure the local MongoDB service is running and the configured database
URI is reachable.

### Start the backend

From `mylife-backend/`:

```bash
npm run dev
```

Local API base URL:

```text
http://localhost:5000/api/v1/
```

### Start Android

Open `mylife-android/` in Android Studio, select an emulator and run the
app.

### Android emulator networking

The Android emulator uses `10.0.2.2` to reach the host computer's
loopback interface.

Use this development base URL when the backend runs on the same
computer:

```text
http://10.0.2.2:5000/api/v1/
```

A physical Android device should use the computer's reachable LAN IP
address instead, with both devices on a network that permits the
connection.

For production, configure the Android app to use the deployed HTTPS API
URL.

## Development workflow

Build each feature in a backend-first, contract-aligned sequence:

1.  Confirm the backend model, validation, routes, controller and
    service.
2.  Verify the endpoint and response using Postman or another API
    client.
3.  Add Android request and response models.
4.  Add the Retrofit endpoint.
5.  Implement the repository.
6.  Define UI state and ViewModel actions.
7.  Build Compose screens and navigation.
8.  Handle loading, empty, error, retry and success states.
9.  Build and test on an emulator.
10. Update documentation when architecture or setup changes.

### Main workstreams

- Core productivity: tasks, reminders, calendar, habits and goals.
- Finance: transactions, categories and analytics.
- Account management: profile, settings, theme preferences, devices
  and sessions.
- Personal management: Notes, Journal and Documents.

## Testing

### Backend

From `mylife-backend/`:

```bash
npm test
```

The repository includes unit and integration test directories. Add
coverage for:

- Authentication and OTP flows.
- User authorization and data isolation.
- CRUD validation.
- Token refresh and logout.
- File upload validation and access control.
- Reminder scheduling.
- Error handling.

If the test script is not configured, check `package.json` and add the
appropriate script before relying on this command.

### Android

Run unit tests:

```bash
cd mylife-android
./gradlew test
```

On Windows:

```powershell
.\gradlew.bat test
```

Run instrumented tests on a connected emulator/device:

```powershell
.\gradlew.bat connectedAndroidTest
```

Test registration, login, OTP verification, password reset, CRUD
operations, network failures, loading states, session expiry and logout.

## Deployment

### Backend

- Deploy Node.js to a reliable hosting platform.
- Use managed MongoDB or securely managed database infrastructure.
- Configure production secrets through a secret manager.
- Enable HTTPS and appropriate CORS rules.
- Configure durable private document storage.
- Set up database backups and retention.
- Configure logging, monitoring and health checks.
- Review rate limits, upload limits and security headers.

### Android

- Configure the production HTTPS API URL.
- Disable development-only network settings.
- Keep signing keys and release credentials outside source control.
- Build and test a release variant.
- Verify authentication, file access and error states against the
  production backend.

### Production checklist

- [ ] Review authentication and authorization.
- [ ] Verify per-user data isolation.
- [ ] Verify document upload limits and private access.
- [ ] Configure database backups.
- [ ] Configure production email delivery.
- [ ] Configure HTTPS and secure CORS.
- [ ] Remove development secrets and debug configuration.
- [ ] Test multiple Android screen sizes and API levels.
- [ ] Review privacy policy and data-deletion behavior.

## Development stages

---

Stage Scope

---

Stage 1 Backend foundation, database,
authentication and API structure

Stage 2 Android foundation, networking,
authentication and navigation

Stage 3 Core app shell, dashboard and
shared UI foundations

Stage 4 Core productivity and finance
modules

Stage 5 Notes, Journal and Documents

Stage 6 Profile, settings, theme
preferences, devices and sessions

---

This README describes the complete target product scope. Track
implementation status separately so documentation does not imply that an
endpoint or workflow is production-ready before it has been implemented
and tested.

## Contributing

Keep changes consistent with the existing architecture:

- Prefer feature-oriented organization on Android.
- Keep backend API contracts synchronized with Android models.
- Validate and authorize user-owned backend resources.
- Keep secrets out of source control.
- Use clear loading, empty, success and error states.
- Avoid unrelated refactors when implementing a feature.
- Update documentation when setup, API behavior or architecture
  changes.

For larger changes, describe the problem, implementation approach and
testing performed in the pull request.

## License

No license has been specified yet. All rights are reserved by the
project owner unless a license is added to this repository.

---

```{=html}
<p align="center">
```

`<strong>`{=html}MyLife`</strong>`{=html}`<br/>`{=html} Your life,
organized in one place.

```{=html}
</p>
```
