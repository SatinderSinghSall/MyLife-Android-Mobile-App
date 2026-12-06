export const siteConfig = {
  name: "MyLife",
  tagline: "Your Life, Organized.",
  description:
    "MyLife is an Android personal assistant app that brings together tasks, reminders, calendar events, expense tracking, goals, habits, notes, journals and documents.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "",
  author: "Satinder Singh Sall",
  creator: "Satinder Singh Sall",
  locale: "en_IN",
  language: "en",
  themeColor: "#7654E8",
  appPlatform: "Android",
  appCategory: "Productivity",
  socialImage: "/app-images/app-icon/app-icon.png",
};

export const mainNavigation = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Screenshots", href: "/screenshots" },
  { label: "About", href: "/about" },
  { label: "Roadmap", href: "/roadmap" },
];

export const featureNavigation = [
  { label: "Dashboard", href: "/features/dashboard" },
  { label: "Tasks", href: "/features/tasks" },
  { label: "Reminders", href: "/features/reminders" },
  { label: "Calendar", href: "/features/calendar" },
  { label: "Finance", href: "/features/finance" },
  { label: "Goals", href: "/features/goals" },
  { label: "Habits", href: "/features/habits" },
  { label: "Notes", href: "/features/notes" },
  { label: "Journal", href: "/features/journal" },
  { label: "Documents", href: "/features/documents" },
];

export const footerNavigation = {
  product: [
    { label: "Features", href: "/features" },
    { label: "Screenshots", href: "/screenshots" },
    { label: "Download", href: "/download" },
    { label: "Changelog", href: "/changelog" },
  ],

  company: [
    { label: "About MyLife", href: "/about" },
    { label: "Developer", href: "/developer" },
    { label: "Technology", href: "/technology" },
    { label: "Roadmap", href: "/roadmap" },
  ],

  support: [
    { label: "FAQ", href: "/faq" },
    { label: "Help Center", href: "/help" },
    { label: "Contact", href: "/contact" },
    { label: "Feedback", href: "/feedback" },
    { label: "Report an Issue", href: "/report-issue" },
  ],

  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Data Deletion", href: "/data-deletion" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Disclaimer", href: "/disclaimer" },
    { label: "Licences", href: "/licenses" },
  ],
};
