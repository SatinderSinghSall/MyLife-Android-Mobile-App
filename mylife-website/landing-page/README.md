# MyLife – Official Website & Landing Page

<p align="center">
  <img src="public/app-images/app-icon/app-icon.png" alt="MyLife App Icon" width="110" />
</p>

<h3 align="center">One App. Everything in Your Life.</h3>

<p align="center">
  The official website for MyLife – an all-in-one personal assistant designed to simplify everyday life, organize responsibilities, and improve productivity.
</p>

---

## 📖 About the Project

**MyLife** is an all-in-one personal assistant Android application designed to bring essential everyday activities together in one organized platform.

This repository contains the official MyLife marketing website and landing page. The website introduces the application, showcases its features, explains its technology and architecture, and provides information and resources for users and developers.

The website is designed to deliver a modern, professional, responsive, and accessible experience across desktop, tablet, and mobile devices.

### Project Objectives

- Introduce the MyLife application and its purpose.
- Showcase application features and screenshots.
- Explain the application's architecture and technology stack.
- Provide application download information.
- Publish project updates, changelogs, and development roadmaps.
- Provide documentation, support, and frequently asked questions.
- Maintain transparency through privacy, security, and legal information.
- Establish an official online presence for the MyLife project.

---

## ✨ Website Features

### 1. Main Landing Page

- Modern hero section.
- Application introduction and overview.
- Android application showcase.
- Feature highlights.
- Productivity overview.
- How MyLife works.
- Technology highlights.
- Developer introduction.
- Roadmap preview.
- FAQ preview.
- Final download call-to-action.

### 2. Application Feature Pages

Dedicated pages and presentation routes for the application's core modules:

| Feature         | Description                                    |
| --------------- | ---------------------------------------------- |
| Dashboard       | Overview of daily activities and productivity  |
| Task Management | Organize and manage everyday tasks             |
| Reminders       | Keep track of important reminders              |
| Calendar        | Manage events and schedules                    |
| Finance         | Track income, expenses, and financial activity |
| Notes           | Capture and organize important information     |
| Journal         | Maintain personal journal entries              |
| Goals           | Set and track personal goals                   |
| Habits          | Build consistent daily habits                  |
| Documents       | Organize important documents                   |

### 3. Information and Marketing Pages

- About
- Project
- Developer
- Architecture
- Technology
- Changelog
- Roadmap
- Screenshots
- Download

### 4. Help and Support Pages

- FAQ
- Help Center
- Contact
- Support
- Feedback
- Report an Issue

### 5. Legal and Transparency Pages

- Privacy Policy
- Terms and Conditions
- Cookie Policy
- Disclaimer
- Data Deletion
- Licenses
- Open Source

---

## 🛠️ Technology Stack

The website uses the following technologies:

| Technology | Purpose                           |
| ---------- | --------------------------------- |
| Next.js    | React-based web framework         |
| React      | Component-based UI development    |
| TypeScript | Type-safe application development |
| CSS        | Styling and responsive layouts    |
| ESLint     | Code quality and linting          |
| Node.js    | JavaScript runtime                |
| npm        | Package management                |

### Application Architecture

- Next.js App Router.
- Route groups for marketing pages.
- Reusable component architecture.
- Centralized website data.
- Shared UI components.
- Centralized utility functions.
- SEO and metadata management.
- Organized public assets.

---

## 📁 Project Structure

```text
landing-page/
│
├── public/
│   ├── app-images/
│   │   ├── app-icon/
│   │   └── app-screenshots/
│   │       └── app-features-screen/
│   │           ├── calendar/
│   │           ├── dashboard/
│   │           ├── documents/
│   │           ├── finance/
│   │           ├── goals/
│   │           ├── habits/
│   │           ├── journal/
│   │           ├── notes/
│   │           ├── reminders/
│   │           └── tasks/
│   │
│   ├── fonts/
│   ├── icons/
│   ├── images/
│   └── screenshots/
│
├── src/
│   ├── app/
│   │   ├── (marketing)/
│   │   │   ├── about/
│   │   │   ├── architecture/
│   │   │   ├── changelog/
│   │   │   ├── contact/
│   │   │   ├── cookie-policy/
│   │   │   ├── data-deletion/
│   │   │   ├── developer/
│   │   │   ├── disclaimer/
│   │   │   ├── download/
│   │   │   ├── faq/
│   │   │   ├── features/
│   │   │   ├── feedback/
│   │   │   ├── help/
│   │   │   ├── licenses/
│   │   │   ├── open-source/
│   │   │   ├── privacy-policy/
│   │   │   ├── project/
│   │   │   ├── report-issue/
│   │   │   ├── roadmap/
│   │   │   ├── screenshots/
│   │   │   ├── support/
│   │   │   ├── technology/
│   │   │   ├── terms/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   │
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── footer.tsx
│   │   │   └── navbar.tsx
│   │   │
│   │   ├── sections/
│   │   │   ├── developer-intro.tsx
│   │   │   ├── faq-preview.tsx
│   │   │   ├── feature-highlights.tsx
│   │   │   ├── feature-page-layout.tsx
│   │   │   ├── features-page-content.tsx
│   │   │   ├── final-cta.tsx
│   │   │   ├── hero-app-showcase.tsx
│   │   │   ├── how-it-works.tsx
│   │   │   ├── phone-showcase.tsx
│   │   │   ├── productivity-overview.tsx
│   │   │   ├── roadmap-preview.tsx
│   │   │   └── technology-highlights.tsx
│   │   │
│   │   └── ui/
│   │       ├── badge.tsx
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── reveal.tsx
│   │       └── section-heading.tsx
│   │
│   ├── data/
│   │   ├── feature-pages.ts
│   │   ├── features.ts
│   │   └── site.ts
│   │
│   ├── lib/
│   │   ├── animations.ts
│   │   ├── seo.ts
│   │   └── utils.ts
│   │
│   └── types/
│
├── .gitignore
├── AGENTS.md
├── README.md
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package-lock.json
├── package.json
└── tsconfig.json
```

---

## 🚀 Getting Started

Follow these instructions to run the website locally.

### Prerequisites

Make sure you have installed:

- Node.js (LTS version recommended).
- npm.
- Git.
- A code editor such as Visual Studio Code.

### 1. Clone the Repository

```bash
git clone <YOUR_REPOSITORY_URL>
```

### 2. Navigate to the Landing Page

```bash
cd "MyLife App/mylife-website/landing-page"
```

If you have already cloned the repository, navigate directly to the existing project directory.

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open the Website

Visit:

```text
http://localhost:3000
```

---

## 📦 Available Scripts

The following are the standard Next.js commands. Confirm the corresponding scripts in `package.json` before using them.

| Command         | Purpose                                         |
| --------------- | ----------------------------------------------- |
| `npm run dev`   | Start the development server                    |
| `npm run build` | Create a production build                       |
| `npm run start` | Start the production server                     |
| `npm run lint`  | Run the configured linting script, if available |

---

## 🎨 Design Philosophy

The MyLife website aims to provide a clean, modern, and professional visual experience.

### Design Principles

- Minimal and uncluttered layouts.
- Consistent typography and spacing.
- Clear visual hierarchy.
- Responsive design.
- Accessible navigation and interactions.
- Reusable UI components.
- Subtle animations and transitions.
- Consistent branding across all pages.

### Visual Direction

- Clean light-theme interface.
- White and soft-grey backgrounds.
- Deep navy typography.
- Blue and violet accent colors.
- Rounded cards and subtle shadows.
- Modern application screenshots and illustrations.

---

## 🔍 SEO and Performance

The website includes an SEO foundation intended to support discoverability and performance.

Current infrastructure includes:

- Application-level metadata.
- `robots.ts` for crawler instructions.
- `sitemap.ts` for sitemap generation.
- Reusable SEO utilities.
- Next.js application routing.

Further optimization should include:

- Page-specific metadata.
- Open Graph metadata.
- Social sharing images.
- Image optimization.
- Accessibility improvements.
- Performance monitoring.
- Search engine indexing verification.

---

## 🖼️ Application Screenshots

Application screenshots are organized by feature under:

```text
public/app-images/app-screenshots/app-features-screen/
```

Each feature has its own directory to make screenshot management and reuse easier.

The screenshots are intended for:

- Landing page showcases.
- Feature detail pages.
- Application walkthroughs.
- Dedicated screenshots gallery.
- Product documentation.

---

## 🔗 Related Projects

MyLife is maintained as a monorepo containing three major project areas:

| Project             | Directory                      | Purpose                     |
| ------------------- | ------------------------------ | --------------------------- |
| Android Application | `mylife-android/`              | Native Android application  |
| Backend API         | `mylife-backend/`              | Node.js and Express backend |
| Website             | `mylife-website/landing-page/` | Official marketing website  |

### Main Application Technology

**Android**

- Kotlin
- Jetpack Compose
- Material 3 Expressive

**Backend**

- Node.js
- Express.js
- MongoDB
- JavaScript

**Website**

- Next.js
- React
- TypeScript
- CSS

---

## 🗺️ Development Roadmap

The website will be developed and improved progressively.

Planned development areas include:

- [ ] Complete landing page design and responsiveness.
- [ ] Refine navigation and footer.
- [ ] Complete individual feature pages.
- [ ] Build application screenshots gallery.
- [ ] Complete About and Developer pages.
- [ ] Complete Architecture and Technology pages.
- [ ] Implement Download page.
- [ ] Complete FAQ and Support pages.
- [ ] Finalize legal and policy pages.
- [ ] Improve accessibility and SEO.
- [ ] Optimize images and website performance.
- [ ] Perform cross-browser testing.
- [ ] Prepare production deployment.
- [ ] Configure the official website domain.

---

## 🤝 Contributing

This is the official website project for MyLife.

Development should follow the established project architecture and coding conventions.

Before contributing:

1. Review the existing project structure.
2. Reuse existing UI components wherever possible.
3. Keep components modular and maintainable.
4. Follow TypeScript conventions.
5. Maintain responsive layouts.
6. Test changes locally before committing.
7. Update documentation when introducing significant changes.

---

## 📄 License

License information will be published as part of the MyLife project documentation.

Please refer to the project's Licenses and Open Source pages for applicable licensing information.

---

## 👨‍💻 Project

**MyLife – All-in-One Personal Assistant**

One App. Everything in Your Life.

Official website and marketing platform for the MyLife Android application.

---

<p align="center">
  Made with ❤️ for MyLife
</p>
