export interface Feature {
  title: string;
  slug: string;
  href: string;
  shortDescription: string;
  description: string;
  icon: string;
  accent: string;
  highlights: string[];
}

export const features: Feature[] = [
  {
    title: "Dashboard",
    slug: "dashboard",
    href: "/features/dashboard",
    shortDescription: "See your day at a glance.",
    description:
      "A centralized overview of your daily activities, tasks, reminders, finances, goals, and habits.",
    icon: "layout-dashboard",
    accent: "violet",
    highlights: [
      "Daily activity overview",
      "Upcoming events and reminders",
      "Task progress",
      "Financial summaries",
    ],
  },
  {
    title: "Task Management",
    slug: "tasks",
    href: "/features/tasks",
    shortDescription: "Turn plans into completed tasks.",
    description:
      "Organize your responsibilities, manage priorities, and keep track of everything you need to accomplish.",
    icon: "list-checks",
    accent: "blue",
    highlights: [
      "Create and organize tasks",
      "Manage priorities and deadlines",
      "Track task completion",
      "Stay on top of your work",
    ],
  },
  {
    title: "Reminders",
    slug: "reminders",
    href: "/features/reminders",
    shortDescription: "Remember what matters.",
    description:
      "Keep important responsibilities and upcoming activities organized with scheduled and recurring reminders.",
    icon: "bell-ring",
    accent: "orange",
    highlights: [
      "Scheduled reminders",
      "Recurring reminders",
      "Due reminder tracking",
      "In-app notifications",
    ],
  },
  {
    title: "Calendar & Events",
    slug: "calendar",
    href: "/features/calendar",
    shortDescription: "Keep your schedule organized.",
    description:
      "Manage important dates, events, and appointments in one convenient calendar.",
    icon: "calendar-days",
    accent: "pink",
    highlights: [
      "Create and manage events",
      "Organize important dates",
      "View upcoming events",
      "Keep your schedule accessible",
    ],
  },
  {
    title: "Expense Tracking",
    slug: "finance",
    href: "/features/finance",
    shortDescription: "Understand where your money goes.",
    description:
      "Record income and expenses, organize transactions, and understand your financial activity.",
    icon: "wallet",
    accent: "green",
    highlights: [
      "Track income and expenses",
      "Organize transaction categories",
      "View monthly summaries",
      "Explore financial breakdowns",
    ],
  },
  {
    title: "Goal Tracking",
    slug: "goals",
    href: "/features/goals",
    shortDescription: "Make meaningful progress.",
    description:
      "Define personal goals, monitor progress, and keep your long-term objectives visible.",
    icon: "target",
    accent: "purple",
    highlights: [
      "Create personal goals",
      "Monitor goal progress",
      "Organize milestones",
      "Review achievements",
    ],
  },
  {
    title: "Habit Tracking",
    slug: "habits",
    href: "/features/habits",
    shortDescription: "Build consistency every day.",
    description:
      "Create positive routines, track daily habits, and monitor your consistency over time.",
    icon: "repeat",
    accent: "teal",
    highlights: [
      "Create daily habits",
      "Track habit completion",
      "Monitor consistency",
      "Build better routines",
    ],
  },
  {
    title: "Notes",
    slug: "notes",
    href: "/features/notes",
    shortDescription: "Keep your ideas within reach.",
    description:
      "Capture useful information, thoughts, and everyday ideas in one organized place.",
    icon: "notebook-pen",
    accent: "yellow",
    highlights: [
      "Create and edit notes",
      "Organize written information",
      "Keep important ideas accessible",
      "Manage personal notes",
    ],
  },
  {
    title: "Journal",
    slug: "journal",
    href: "/features/journal",
    shortDescription: "Make space for reflection.",
    description:
      "Maintain a personal journal to document experiences, thoughts, and everyday moments.",
    icon: "book-heart",
    accent: "rose",
    highlights: [
      "Write journal entries",
      "Record personal reflections",
      "Review previous entries",
      "Keep memories organized",
    ],
  },
  {
    title: "Documents",
    slug: "documents",
    href: "/features/documents",
    shortDescription: "Keep important files organized.",
    description:
      "Store and manage your personal documents in one convenient location.",
    icon: "folder-lock",
    accent: "indigo",
    highlights: [
      "Upload personal documents",
      "Organize document information",
      "Access stored files",
      "Manage document records",
    ],
  },
];

export function getFeatureBySlug(slug: string) {
  return features.find((feature) => feature.slug === slug);
}
