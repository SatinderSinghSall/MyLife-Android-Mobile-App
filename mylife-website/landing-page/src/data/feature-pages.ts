export type FeaturePageData = {
  slug: string;
  title: string;
  eyebrow: string;
  shortDescription: string;
  description: string;
  overview: string;
  benefits: string[];
  capabilities: string[];
  screenshots: string[];
  relatedFeatures: string[];
};

const screenshotBase = "/app-images/app-screenshots/app-features-screen";

export const featurePages: FeaturePageData[] = [
  {
    slug: "tasks",
    title: "Task Management",
    eyebrow: "Stay organized",
    shortDescription: "Plan your day and keep track of what needs to get done.",
    description:
      "Take control of your everyday responsibilities with MyLife Task Management. Create tasks, organize what needs your attention, and track progress as you work through your daily plans.",
    overview:
      "MyLife provides a dedicated space for managing your tasks. Create new tasks, update existing ones, review their details, and keep your responsibilities organized alongside the other areas of your personal life.",
    benefits: [
      "Keep everyday responsibilities organized",
      "Track progress on your tasks",
      "Create and update tasks in one place",
      "Bring more structure to your daily routine",
    ],
    capabilities: [
      "Task creation and editing",
      "Task details and management",
      "Task progress tracking",
      "A dedicated task management workspace",
    ],
    screenshots: [
      `${screenshotBase}/tasks/tasks-screen-1.jpg`,
      `${screenshotBase}/tasks/tasks-screen-2.jpg`,
      `${screenshotBase}/tasks/tasks-screen-3.jpg`,
      `${screenshotBase}/tasks/tasks-screen-4.jpg`,
    ],
    relatedFeatures: ["reminders", "calendar", "dashboard"],
  },
  {
    slug: "reminders",
    title: "Reminders",
    eyebrow: "Remember what matters",
    shortDescription:
      "Keep important tasks and moments from slipping your mind.",
    description:
      "Stay aware of the things you need to remember. MyLife Reminders gives you a dedicated place to create reminders, manage their details, and keep upcoming responsibilities visible.",
    overview:
      "Bring your reminders into your everyday planning routine. Create and update reminders, review their information, and use the reminder management experience to keep track of important activities.",
    benefits: [
      "Create reminders for important activities",
      "Keep upcoming responsibilities visible",
      "Manage reminder details in one place",
      "Support a more organized daily routine",
    ],
    capabilities: [
      "Reminder creation and editing",
      "Reminder management",
      "Reminder scheduling support",
      "In-app notification integration",
    ],
    screenshots: [
      `${screenshotBase}/reminders/reminders-screen-1.jpg`,
      `${screenshotBase}/reminders/reminders-screen-2.jpg`,
      `${screenshotBase}/reminders/reminders-screen-3.jpg`,
      `${screenshotBase}/reminders/reminders-screen-4.jpg`,
      `${screenshotBase}/reminders/reminders-screen-5.jpg`,
    ],
    relatedFeatures: ["tasks", "calendar", "dashboard"],
  },
  {
    slug: "calendar",
    title: "Calendar & Events",
    eyebrow: "Make time count",
    shortDescription: "Keep your events and important dates organized.",
    description:
      "Plan your schedule with MyLife Calendar & Events. Create events, manage event details, and keep important dates visible so you can better organize the days ahead.",
    overview:
      "The calendar module brings event management into your personal assistant. Use the calendar interface to review your schedule and the event creation and editing screens to manage your plans.",
    benefits: [
      "Organize upcoming events",
      "Keep important dates in view",
      "Create and update event details",
      "Bring event planning into your daily routine",
    ],
    capabilities: [
      "Calendar and event overview",
      "Event creation and editing",
      "Event detail management",
      "Integration with your daily planning",
    ],
    screenshots: [
      `${screenshotBase}/calendar/calender-screen-1.jpg`,
      `${screenshotBase}/calendar/calender-screen-2.jpg`,
      `${screenshotBase}/calendar/calender-screen-3.jpg`,
      `${screenshotBase}/calendar/calender-screen-4.jpg`,
      `${screenshotBase}/calendar/calender-screen-5.jpg`,
      `${screenshotBase}/calendar/calender-screen-6.jpg`,
    ],
    relatedFeatures: ["tasks", "reminders", "dashboard"],
  },
  {
    slug: "finance",
    title: "Expense Tracking",
    eyebrow: "Understand your money",
    shortDescription:
      "Keep track of income, expenses, and your financial activity.",
    description:
      "Get a clearer view of your financial activity with MyLife Finance. Record income and expenses, organize transactions by category, and review financial summaries and analytics to understand your money over time.",
    overview:
      "MyLife Finance combines transaction management with a dedicated analytics experience. Manage transactions, work with categories, and review financial reports that help you understand income, expenses, balances, and spending patterns.",
    benefits: [
      "Record income and expenses",
      "Organize transactions by category",
      "Review financial summaries and reports",
      "Understand spending patterns through analytics",
    ],
    capabilities: [
      "Income and expense transactions",
      "Transaction creation and editing",
      "Category management",
      "Financial summaries and analytics",
      "Monthly financial reports",
      "Category breakdowns and financial trends",
    ],
    screenshots: [
      `${screenshotBase}/finance/finance-screen-1.jpg`,
      `${screenshotBase}/finance/finance-screen-2.jpg`,
      `${screenshotBase}/finance/finance-screen-3.jpg`,
      `${screenshotBase}/finance/finance-screen-4.jpg`,
      `${screenshotBase}/finance/finance-screen-5.jpg`,
      `${screenshotBase}/finance/finance-screen-6.jpg`,
      `${screenshotBase}/finance/finance-screen-7.jpg`,
      `${screenshotBase}/finance/finance-screen-8.jpg`,
      `${screenshotBase}/finance/finance-screen-9.jpg`,
      `${screenshotBase}/finance/finance-screen-10.jpg`,
      `${screenshotBase}/finance/finance-screen-11.jpg`,
      `${screenshotBase}/finance/finance-screen-12.jpg`,
    ],
    relatedFeatures: ["goals", "dashboard", "notes"],
  },
  {
    slug: "goals",
    title: "Goal Tracking",
    eyebrow: "Turn plans into progress",
    shortDescription:
      "Set meaningful goals and follow your progress over time.",
    description:
      "Give your ambitions a place in your everyday routine with MyLife Goals. Create personal goals, manage their details, and keep track of your progress as you work towards the things that matter to you.",
    overview:
      "The goals module provides a dedicated experience for creating, reviewing, and managing personal goals. Use the goals overview to see your goals and the detail screens to focus on individual targets.",
    benefits: [
      "Create and organize personal goals",
      "Track progress toward your targets",
      "Keep your priorities visible",
      "Review your goals over time",
    ],
    capabilities: [
      "Goal creation and editing",
      "Goal overview",
      "Individual goal details",
      "Progress tracking",
    ],
    screenshots: [
      `${screenshotBase}/goals/goal-screen-1.jpg`,
      `${screenshotBase}/goals/goal-screen-2.jpg`,
      `${screenshotBase}/goals/goal-screen-3.jpg`,
      `${screenshotBase}/goals/goal-screen-4.jpg`,
      `${screenshotBase}/goals/goal-screen-5.jpg`,
      `${screenshotBase}/goals/goal-screen-6.jpg`,
      `${screenshotBase}/goals/goal-screen-7.jpg`,
      `${screenshotBase}/goals/goal-screen-8.jpg`,
      `${screenshotBase}/goals/goal-screen-9.jpg`,
      `${screenshotBase}/goals/goal-screen-10.jpg`,
      `${screenshotBase}/goals/goal-screen-11.jpg`,
      `${screenshotBase}/goals/goal-screen-12.jpg`,
      `${screenshotBase}/goals/goal-screen-13.jpg`,
    ],
    relatedFeatures: ["habits", "tasks", "dashboard"],
  },
  {
    slug: "habits",
    title: "Habit Tracking",
    eyebrow: "Build consistency",
    shortDescription: "Create routines and keep track of your daily habits.",
    description:
      "Build consistency through everyday actions with MyLife Habit Tracking. Create personal habits, record your activity, and review your consistency as you work towards a more structured routine.",
    overview:
      "The habits module includes dedicated screens for viewing habits, creating or editing them, and reviewing individual habit details. It gives your daily routines a clear place alongside your other personal goals.",
    benefits: [
      "Create personal habits",
      "Record habit activity",
      "Monitor consistency",
      "Build routines through regular tracking",
    ],
    capabilities: [
      "Habit creation and editing",
      "Habit overview",
      "Individual habit details",
      "Habit activity and tracking",
    ],
    screenshots: [
      `${screenshotBase}/habits/habit-screen-1.jpg`,
      `${screenshotBase}/habits/habit-screen-2.jpg`,
      `${screenshotBase}/habits/habit-screen-3.jpg`,
      `${screenshotBase}/habits/habit-screen-4.jpg`,
      `${screenshotBase}/habits/habit-screen-5.jpg`,
      `${screenshotBase}/habits/habit-screen-6.jpg`,
      `${screenshotBase}/habits/habit-screen-7.jpg`,
      `${screenshotBase}/habits/habit-screen-8.jpg`,
    ],
    relatedFeatures: ["goals", "tasks", "dashboard"],
  },
  {
    slug: "notes",
    title: "Notes",
    eyebrow: "Capture your thoughts",
    shortDescription: "Keep ideas, information, and everyday notes together.",
    description:
      "Capture ideas and keep useful information close with MyLife Notes. Create and update notes in a dedicated space where everyday thoughts and important details can stay organized.",
    overview:
      "MyLife Notes provides a dedicated notes workspace with screens for viewing, creating, and editing notes. It works alongside the journal and document modules to keep your personal information organized.",
    benefits: [
      "Capture ideas and information",
      "Create and update notes",
      "Keep useful details organized",
      "Revisit your saved notes",
    ],
    capabilities: [
      "Notes overview",
      "Note creation and editing",
      "Note management",
      "A dedicated space for saved information",
    ],
    screenshots: [
      `${screenshotBase}/notes/notes-screen-1.jpg`,
      `${screenshotBase}/notes/notes-screen-2.jpg`,
      `${screenshotBase}/notes/notes-screen-3.jpg`,
      `${screenshotBase}/notes/notes-screen-4.jpg`,
      `${screenshotBase}/notes/notes-screen-5.jpg`,
      `${screenshotBase}/notes/notes-screen-6.jpg`,
    ],
    relatedFeatures: ["journal", "documents", "tasks"],
  },
  {
    slug: "journal",
    title: "Personal Journal",
    eyebrow: "Reflect and remember",
    shortDescription: "Create a personal space for your daily reflections.",
    description:
      "Make space for reflection with MyLife Journal. Write personal entries, record everyday experiences, and keep your reflections together in a dedicated journal.",
    overview:
      "The journal module includes an overview of journal entries and dedicated screens for creating and editing them. It gives your written reflections a separate home within MyLife.",
    benefits: [
      "Write personal journal entries",
      "Create and edit reflections",
      "Record everyday experiences",
      "Revisit previous entries",
    ],
    capabilities: [
      "Journal entry overview",
      "Journal entry creation",
      "Journal entry editing",
      "Personal reflection management",
    ],
    screenshots: [
      `${screenshotBase}/journal/journal-screen-1.jpg`,
      `${screenshotBase}/journal/journal-screen-2.jpg`,
      `${screenshotBase}/journal/journal-screen-3.jpg`,
      `${screenshotBase}/journal/journal-screen-4.jpg`,
      `${screenshotBase}/journal/journal-screen-5.jpg`,
    ],
    relatedFeatures: ["notes", "goals", "habits"],
  },
  {
    slug: "documents",
    title: "Document Management",
    eyebrow: "Keep important files close",
    shortDescription: "Keep your important documents organized in one place.",
    description:
      "Keep important files organized with MyLife Documents. Upload documents, review their details, and manage your stored files through a dedicated document management experience.",
    overview:
      "The documents module includes a document overview, document details, and a dedicated upload experience. It provides a central place to manage the documents you choose to store in MyLife.",
    benefits: [
      "Upload personal documents",
      "Review document details",
      "Access stored documents",
      "Manage documents in one place",
    ],
    capabilities: [
      "Document overview",
      "Document upload",
      "Document detail view",
      "Document management",
    ],
    screenshots: [
      `${screenshotBase}/documents/documents-screen-1.jpg`,
      `${screenshotBase}/documents/documents-screen-2.jpg`,
      `${screenshotBase}/documents/documents-screen-3.jpg`,
    ],
    relatedFeatures: ["notes", "dashboard", "tasks"],
  },
  {
    slug: "dashboard",
    title: "Personal Dashboard",
    eyebrow: "Your day at a glance",
    shortDescription: "Get an overview of important areas of your daily life.",
    description:
      "See more of your day in one place with the MyLife Personal Dashboard. Bring together useful summaries from tasks, upcoming events, reminders, finances, goals, and habits so you can get a clearer overview of your everyday activities.",
    overview:
      "The dashboard acts as a central overview for your personal assistant. Instead of treating each area of your life separately, MyLife brings information from multiple modules together in one place to support your daily planning.",
    benefits: [
      "Review your daily tasks",
      "See upcoming events and reminders",
      "Get an overview of financial activity",
      "Review goals and habit summaries",
    ],
    capabilities: [
      "Daily task overview",
      "Upcoming event summaries",
      "Pending reminder overview",
      "Financial activity summary",
      "Goal and habit summaries",
    ],
    screenshots: [
      `${screenshotBase}/dashboard/dashboard-screen-1.jpg`,
      `${screenshotBase}/dashboard/dashboard-screen-2.jpg`,
      `${screenshotBase}/dashboard/dashboard-screen-3.jpg`,
      `${screenshotBase}/dashboard/dashboard-screen-4.jpg`,
      `${screenshotBase}/dashboard/dashboard-screen-5.jpg`,
    ],
    relatedFeatures: [
      "tasks",
      "reminders",
      "calendar",
      "finance",
      "goals",
      "habits",
    ],
  },
];

export function getFeaturePage(slug: string) {
  return featurePages.find((feature) => feature.slug === slug);
}
