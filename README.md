# MyLife - Personal Life Manager

- Android Mobile App (Full-Stack)

**Your life, organized in one place.**

An all-in-one personal assistant with a native Android app and a
cloud-backed REST API.

![Platform](https://img.shields.io/badge/Platform-Android-3DDC84?logo=android&logoColor=white)
![Kotlin](https://img.shields.io/badge/Android-Kotlin%20%2B%20Compose-7F52FF?logo=kotlin&logoColor=white)
![Backend](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933?logo=nodedotjs&logoColor=white)
![Database](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)
![Architecture](https://img.shields.io/badge/Architecture-Full--Stack-blue)

---

# 👨‍💻 About Me

Hi, I'm **Satinder Singh Sall**, a Full-Stack Developer, AI Enthusiast, and MCA student passionate about building scalable digital products, intelligent software systems, and meaningful user experiences.

My journey spans across **Web Development, Mobile Applications, Artificial Intelligence, Cloud Technologies, and Creative Writing**. I enjoy transforming ideas into production-ready solutions using modern technologies while continuously exploring emerging fields like Machine Learning, Computer Vision, and Automation.

Currently, I'm pursuing my **Master of Computer Applications (MCA)** while actively developing full-stack applications, AI-powered solutions, and open-source learning resources. My work focuses on creating software that is not only functional but also scalable, maintainable, and impactful.

## 🚀 What I'm Building

- 🤖 AI-Powered Attendance System using Face Recognition & Voice Biometrics
- 🌐 Modern Full-Stack Web Applications
- 📱 Cross-Platform Mobile Applications
- 🎮 Exploring Game Development & Interactive Experiences
- 📚 Open-Source Learning Roadmaps and Technical Resources
- ✍️ Satinder Poetry — A platform for original poetry, essays, and creative writing

## 🛠️ Core Technologies

**Frontend:** React, Next.js, TypeScript, Tailwind CSS
**Backend:** Node.js, Express.js, REST APIs
**Databases:** MongoDB, PostgreSQL, MySQL, Firebase, Supabase
**DevOps & Cloud:** Docker, GitHub Actions, Vercel, Render
**Programming:** Python, Java, JavaScript, C++, C#, Kotlin
**AI / ML:** Python, Computer Vision, Face Recognition, Automation
**Mobile Apps:** High-Performance Android, iOS, Cross-Platform & Native Development

## 🌍 Connect With Me

🌐 Portfolio: https://satinder-portfolio.vercel.app

💻 GitHub: https://github.com/SatinderSinghSall

💼 LinkedIn: https://www.linkedin.com/in/satinder-singh-sall-b62049204/

🎥 YouTube: https://www.youtube.com/@satindersinghsall.3841

✍️ Satinder Poetry: https://satinderpoetry.com

🤖 AI Attendance Project: https://ai-attendance-app-satinder.vercel.app/

---

> _"I believe great software is built at the intersection of engineering excellence, continuous learning, creativity, and real-world problem solving."_

⭐ Always learning. Always building. Always improving.

---

---

## Overview

**MyLife** brings everyday personal-management tools together in one
application. It is designed to help users plan their time, manage
responsibilities, track finances and goals, build habits, keep personal
notes and journal entries, and organize important documents.

This repository is a full-stack monorepo containing:

- **`mylife-android/`** --- native Android application built with
  Kotlin and Jetpack Compose.
- **`mylife-backend/`** --- JavaScript REST API built with Node.js and
  Express.
- **`documentation/`** --- project documentation and technical
  resources.

The application uses a cloud-backed data model. Android stores only the
local information needed for app preferences and authentication state;
primary personal records are managed through the backend.

> **Project status:** This README describes the product scope and the
> current repository organization. It does not imply that every listed
> workflow is complete or production-ready. Check the implementation and
> test each module before relying on it.

## Contents

- [Product features](#product-features)
- [Technology stack](#technology-stack)
- [System architecture](#system-architecture)
- [Repository layout](#repository-layout)
- [Android application](#android-application)
- [Backend API](#backend-api)
- [Authentication and security](#authentication-and-security)
- [Data and file storage](#data-and-file-storage)
- [API conventions](#api-conventions)
- [Getting started](#getting-started)
- [Environment configuration](#environment-configuration)
- [Running the application](#running-the-application)
- [Development workflow](#development-workflow)
- [Testing](#testing)
- [Deployment considerations](#deployment-considerations)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Product features

The following sections describe the intended MyLife feature set.
Implementation status may vary by module.

---

Module Purpose Planned capabilities

---

Authentication Account access Email/password, email
OTP verification,
password recovery and
session handling

Dashboard Daily overview Productivity summary
and shortcuts to
personal modules

Tasks Work organization Create, edit, delete,
prioritize and track
tasks

Reminders Time-based prompts Schedule and manage
reminders with
notification support

Calendar & events Schedule management Create and edit events
and review upcoming
commitments

Finance Personal finance Record income and
expenses, categorize
transactions and view
analytics

Goals Long-term progress Set goals, define
targets and track
progress

Habits Routine building Create habits, record
activity and review
consistency

Notes Quick information Create, edit, search
capture and organize personal
notes

Journal Personal reflection Write, browse and
revisit journal entries

Documents File organization Upload, browse,
retrieve and delete
personal documents

Profile & settings Personal preferences Edit profile, configure
preferences and choose
app theme

Devices & sessions Account security Review registered
devices and available
session controls

---

### Authentication scope

The current authentication plan uses **email and password with email OTP
verification**. Google Sign-In is intentionally outside the current
scope.

### Notes, Journal and Documents

These modules are included in the complete product scope. Their backend
and Android workflows should be verified against the current
implementation before being described as finished.

---

## Technology stack

Area Technology

---

Android language Kotlin
Android UI Jetpack Compose
Design system Material 3 Expressive
Android architecture Feature-oriented, ViewModel-based
Asynchronous operations Kotlin Coroutines and Flow
Navigation Navigation Compose
Dependency injection Hilt
Networking Retrofit and OkHttp
Serialization Kotlin Serialization
Local preferences and auth state DataStore
Backend runtime Node.js
Backend language JavaScript
Backend framework Express.js
Database MongoDB
ODM Mongoose
Authentication JWT access and refresh tokens
Email delivery Nodemailer
File uploads Multer-based upload handling
API documentation Swagger / OpenAPI configuration

Dependency versions are maintained in the Android Gradle version catalog
and the backend `package.json` / lockfile.

---

## System architecture

MyLife follows a client-server architecture. The Android application
communicates with the backend through a JSON REST API. The backend
handles authentication, authorization, validation, persistence and
supporting services.

```text
┌─────────────────────────────────────────────┐
│              ANDROID APPLICATION            │
│                                             │
│  Jetpack Compose screens                    │
│              ↓                              │
│  ViewModels and UI state                    │
│              ↓                              │
│  Repositories                               │
│              ↓                              │
│  Retrofit / OkHttp                          │
│              ↓                              │
│  Local preference and token storage         │
└──────────────────────┬──────────────────────┘
                       │
                 JSON REST API
                       │
┌──────────────────────▼──────────────────────┐
│                NODE.JS BACKEND              │
│                                             │
│  Express routes                             │
│              ↓                              │
│  Authentication and validation middleware  │
│              ↓                              │
│  Controllers and services                   │
│              ↓                              │
│  Mongoose models                            │
│              ↓                              │
│  MongoDB                                    │
│                                             │
│  Email • Token service • File storage       │
│  Reminder scheduler                         │
└─────────────────────────────────────────────┘
```

### Android request flow

1.  A Compose screen displays data and collects user actions.
2.  The screen delegates actions to its ViewModel.
3.  The ViewModel performs asynchronous work and updates observable UI
    state.
4.  The repository calls the Retrofit API service.
5.  The network layer attaches authentication credentials when required.
6.  The backend processes the request and returns a response.
7.  The result is reflected in the ViewModel and UI.

### Backend request flow

1.  Express receives an HTTP request.
2.  Middleware validates the request and authenticates it where
    required.
3.  A controller delegates work to the relevant service or model.
4.  Mongoose reads or updates MongoDB.
5.  The API returns a JSON response.
6.  Centralized error middleware handles unexpected failures.

---

## Repository layout

```text
MyLife App/
├── documentation/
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
│   ├── gradle.properties
│   ├── gradlew
│   ├── gradlew.bat
│   └── settings.gradle.kts
│
├── mylife-backend/
│   ├── src/
│   │   ├── config/
│   │   ├── docs/
│   │   ├── jobs/
│   │   ├── middleware/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── categories/
│   │   │   ├── dashboard/
│   │   │   ├── devices/
│   │   │   ├── documents/
│   │   │   ├── events/
│   │   │   ├── goals/
│   │   │   ├── habits/
│   │   │   ├── journal/
│   │   │   ├── notes/
│   │   │   ├── notifications/
│   │   │   ├── reminders/
│   │   │   ├── tasks/
│   │   │   ├── transactions/
│   │   │   ├── users/
│   │   │   ├── crud.routes.js
│   │   │   └── crud.schemas.js
│   │   ├── services/
│   │   │   ├── email/
│   │   │   ├── storage/
│   │   │   └── token/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── postman/
│   ├── scripts/
│   ├── storage/
│   ├── tests/
│   │   ├── integration/
│   │   └── unit/
│   ├── package.json
│   └── README.md
├── .gitignore
└── README.md
```

This is a high-level map of the current repository. Feature folders may
gain additional files as development continues.

---

## Android application

**Application package:** `com.mylife.app`

The Android project separates shared infrastructure from
feature-specific code.

### Shared packages

---

Package Responsibility

---

`core/network` API configuration, Retrofit
service, auth interceptor, token
authenticator and network result
handling

`core/navigation` App destinations and navigation
graph

`core/datastore` Persistent application preferences

`core/designsystem` Reusable UI components, theme and
typography

`data/local` Local app data such as
authentication tokens

`data/remote` Remote API definitions

`data/repository` Shared data access

`domain` Domain models, repository contracts
and use cases

`di` Dependency injection

`ui/theme` Colors, shapes, typography and
Material theme

---

### Feature organization

A feature may contain:

- **Models** for API requests and responses.
- **Repositories** for data access and API communication.
- **ViewModels** for screen state and user actions.
- **UI state** for loading, content, errors and action feedback.
- **Compose screens** and reusable presentation components.

### UI quality standards

The intended UI experience emphasizes:

- Consistent Material 3 Expressive styling.
- Light, dark and system theme support.
- Responsive layouts and correct scrolling.
- Clear loading, empty, success and error states.
- Skeleton placeholders where useful.
- Retry actions for recoverable errors.
- Disabled controls and progress indicators during submissions.
- Accessible labels and touch targets.

---

## Backend API

The backend lives in `mylife-backend/` and exposes REST endpoints to the
Android application.

### Backend responsibilities

- Authentication and account management.
- User-scoped data operations.
- Request validation and authorization.
- MongoDB persistence through Mongoose.
- Email OTP delivery through Nodemailer.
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

Some modules use shared CRUD route and schema utilities; others use
dedicated controllers, services, validation and route files.

### Supporting services

- `config/` --- environment, database, logger and Swagger
  configuration.
- `middleware/` --- authentication, validation, error and not-found
  handling.
- `services/email/` --- Nodemailer transport and email templates.
- `services/storage/` --- file storage implementation.
- `services/token/` --- token utilities.
- `jobs/` --- background jobs such as reminder scheduling.
- `utils/` --- shared application helpers.

---

## Authentication and security

The current authentication scope uses email/password authentication with
email OTP verification.

### Token flow

- The backend issues access and refresh tokens after successful
  authentication.
- The Android client stores tokens using its local token-storage
  implementation.
- Authenticated API requests send the access token.
- The refresh-token mechanism supports renewing expired access tokens.
- Logout clears local authentication data and requests server-side
  session revocation where supported.

### Security practices

- Keep secrets in environment variables; never commit them.
- Use HTTPS in deployed environments.
- Hash passwords on the backend.
- Store refresh tokens securely on the server, preferably as hashes.
- Validate and authorize every user-owned resource on the backend.
- Enforce file-upload size and type restrictions.
- Never log passwords, OTPs or access/refresh tokens.
- Rate-limit authentication and OTP endpoints.
- Use least-privilege database and storage credentials.
- Keep dependencies updated.

**Never place MongoDB credentials, SMTP credentials or JWT signing
secrets in the Android application.**

---

## Data and file storage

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

Local storage is used for application preferences and authentication
state. Primary personal data is cloud-backed through the API.

---

## API conventions

**Base API prefix:** `/api/v1`

The Android application communicates with the backend through Retrofit.

HTTP method Typical purpose

---

`GET` Retrieve resources
`POST` Create a resource or perform an action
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

Swagger configuration is located under `src/config/swagger.js`. Use the
route definitions and generated API documentation as the source of truth
for endpoint paths, request bodies and response models.

---

## Getting started

### Prerequisites

Install the following tools:

- Git
- Node.js (supported LTS release)
- npm
- MongoDB Community Server or access to a MongoDB deployment
- Android Studio
- Android SDK and an Android emulator
- The JDK version required by the Android Gradle configuration
- VS Code or another backend editor

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd "MyLife App"
```

Replace the placeholder with your actual GitHub repository URL.

### 2. Set up the backend

```bash
cd mylife-backend
npm install
```

Create a `.env` file in `mylife-backend/`, configure the variables
described below, and make sure MongoDB is running.

Start the backend:

```bash
npm run dev
```

Check `package.json` for the exact scripts available in your checkout.

### 3. Set up Android

1.  Open the `mylife-android/` directory in Android Studio.
2.  Allow Gradle sync to finish.
3.  Configure the development API base URL.
4.  Start an emulator or connect a physical Android device.
5.  Run the Android `app` configuration.

---

## Environment configuration

Create `mylife-backend/.env` locally. **Do not commit this file.**

Example development configuration:

```dotenv
# Application
NODE_ENV=development
PORT=5000
API_PREFIX=/api/v1

# Database
MONGODB_URI=mongodb://127.0.0.1:27017/mylife_db

# JWT — replace both values with long, random secrets
JWT_ACCESS_SECRET=replace_with_a_secure_random_secret
JWT_REFRESH_SECRET=replace_with_another_secure_random_secret

JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d

# Email — configure with your SMTP provider
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your_email@example.com
SMTP_PASS=your_email_app_password
EMAIL_FROM=MyLife <your_email@example.com>
```

> The exact required variable names must match
> `src/config/environment.js` and the email transport implementation.
> Add any additional required variables from those files. Never use
> example secrets in a real deployment.

---

## Running the application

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

### Run Android

Open `mylife-android/` in Android Studio, select an emulator and run the
app.

### Android emulator networking

The Android emulator uses `10.0.2.2` to reach the host computer's
loopback interface.

When the backend runs on the same computer, use:

```text
http://10.0.2.2:5000/api/v1/
```

A physical Android device should use the computer's reachable LAN IP
address, with both devices on a network that permits the connection.

For production, configure the Android app to use the deployed HTTPS API
URL.

---

## Development workflow

MyLife is developed using a **backend-first, contract-aligned
workflow**:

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

- **Core productivity:** tasks, reminders, calendar, habits and goals.
- **Finance:** transactions, categories and analytics.
- **Account management:** profile, settings, theme preferences,
  devices and sessions.
- **Personal management:** Notes, Journal and Documents.

---

## Testing

### Backend tests

From `mylife-backend/`:

```bash
npm test
```

The repository includes unit and integration test directories. Useful
coverage areas include:

- Authentication and OTP flows.
- User authorization and data isolation.
- CRUD validation.
- Token refresh and logout.
- File upload validation and access control.
- Reminder scheduling.
- Error handling.

If the test script is not configured, check `package.json` and add the
appropriate script before relying on this command.

### Android tests

Run unit tests from `mylife-android/`:

```bash
./gradlew test
```

On Windows:

```powershell
.\gradlew.bat test
```

Run instrumented tests on a connected emulator or device:

```powershell
.\gradlew.bat connectedAndroidTest
```

Test registration, login, OTP verification, password reset, CRUD
operations, network failures, loading states, session expiry and logout.

---

## Deployment considerations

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

### Production readiness checklist

- [ ] Review authentication and authorization.
- [ ] Verify per-user data isolation.
- [ ] Verify document upload limits and private access.
- [ ] Configure database backups.
- [ ] Configure production email delivery.
- [ ] Configure HTTPS and secure CORS.
- [ ] Remove development secrets and debug configuration.
- [ ] Test multiple Android screen sizes and API levels.
- [ ] Review privacy policy and data-deletion behavior.

---

## Roadmap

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

This roadmap describes the project workstreams. Track implementation and
testing status separately; a module appearing in the roadmap or feature
list does not mean it is complete.

---

## Contributing

Contributions and improvements should remain consistent with the
existing architecture.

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

---

## License

No license has been specified yet. All rights are reserved by the
project owner unless a license is added to this repository.

---

**MyLife --- Your life, organized in one place.**

Built to bring your everyday personal workflows together.
