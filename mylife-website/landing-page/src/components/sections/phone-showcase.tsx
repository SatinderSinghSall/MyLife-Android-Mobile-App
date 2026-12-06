import {
  Bell,
  CalendarDays,
  Check,
  CircleCheck,
  Clock3,
  FileText,
  LayoutDashboard,
  ListTodo,
  MoreHorizontal,
  Target,
  Wallet,
} from "lucide-react";

const activities = [
  {
    title: "Complete project proposal",
    time: "10:30 AM",
    done: true,
  },
  {
    title: "Review monthly budget",
    time: "12:00 PM",
    done: false,
  },
  {
    title: "Read for 30 minutes",
    time: "06:00 PM",
    done: false,
  },
];

const overviewItems = [
  {
    label: "Tasks",
    value: "08",
    detail: "3 completed",
    icon: ListTodo,
    color: "text-[#7654e8]",
    background: "bg-[#f1edff]",
  },
  {
    label: "Events",
    value: "03",
    detail: "Coming up",
    icon: CalendarDays,
    color: "text-[#3678d8]",
    background: "bg-[#edf4ff]",
  },
  {
    label: "Savings",
    value: "₹8.5k",
    detail: "This month",
    icon: Wallet,
    color: "text-[#16865c]",
    background: "bg-[#edf8f2]",
  },
  {
    label: "Goals",
    value: "72%",
    detail: "On your way",
    icon: Target,
    color: "text-[#c47a27]",
    background: "bg-[#fff5e9]",
  },
];

export function PhoneShowcase() {
  return (
    <div className="relative mx-auto w-full max-w-[340px] px-2">
      {/* Soft background */}
      <div className="pointer-events-none absolute inset-x-8 top-16 bottom-12 rounded-full bg-[#e9e2ff]/70 blur-[75px]" />

      {/* Device frame */}
      <div className="relative rounded-[43px] border-[6px] border-[#24222b] bg-[#24222b] p-[5px] shadow-[0_28px_75px_rgba(35,27,55,0.19)]">
        {/* Screen */}
        <div className="relative overflow-hidden rounded-[34px] bg-[#faf9fd]">
          {/* Status bar */}
          <div className="relative flex h-9 items-center justify-between bg-white px-5 text-[10px] font-semibold text-[#292633]">
            <span>9:41</span>

            {/* Device camera */}
            <div className="absolute left-1/2 top-1.5 h-[17px] w-[72px] -translate-x-1/2 rounded-full bg-[#24222b]" />

            <div className="flex items-center gap-1.5">
              <span className="h-[7px] w-[11px] rounded-[2px] bg-[#292633]" />
              <span className="h-[8px] w-[8px] rounded-full bg-[#292633]" />
              <span className="relative h-[9px] w-[16px] rounded-[2px] border border-[#292633]">
                <span className="absolute inset-[2px] rounded-[1px] bg-[#292633]" />
              </span>
            </div>
          </div>

          {/* App header */}
          <header className="flex items-center justify-between border-b border-[#f0edf4] bg-white px-5 pb-3.5 pt-2">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-[12px] bg-[#7654e8] text-white shadow-[0_4px_10px_rgba(118,84,232,0.22)]">
                <LayoutDashboard size={18} strokeWidth={2.2} />
              </div>

              <div>
                <p className="text-[15px] font-bold tracking-[-0.5px] text-[#24212d]">
                  MyLife<span className="text-[#7654e8]">.</span>
                </p>
                <p className="text-[9px] font-medium text-[#9691a2]">
                  PERSONAL SPACE
                </p>
              </div>
            </div>

            <button
              type="button"
              aria-label="Notifications"
              className="relative flex size-9 items-center justify-center rounded-full border border-[#eeeaf3] bg-white text-[#575265]"
            >
              <Bell size={17} />
              <span className="absolute right-[7px] top-[7px] size-1.5 rounded-full bg-[#7654e8]" />
            </button>
          </header>

          {/* Dashboard content */}
          <main className="px-4 pb-4 pt-4">
            {/* Greeting */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[10px] font-medium text-[#918b9d]">
                  YOUR PERSONAL DASHBOARD
                </p>

                <h3 className="mt-1 text-[21px] font-bold tracking-[-0.8px] text-[#24212d]">
                  Good morning!
                </h3>

                <p className="mt-1 text-[11px] text-[#827c8e]">
                  A little progress goes a long way.
                </p>
              </div>

              <div className="flex size-9 items-center justify-center rounded-full bg-[#f0ebff] text-[#7654e8]">
                <CircleCheck size={19} />
              </div>
            </div>

            {/* Overview */}
            <section className="mt-5">
              <div className="mb-2.5 flex items-center justify-between">
                <h4 className="text-[12px] font-bold text-[#302c3a]">
                  Your overview
                </h4>

                <span className="text-[9px] font-medium text-[#9690a0]">
                  This month
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {overviewItems.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-[17px] border border-[#eeeaf3] bg-white p-3"
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex size-8 items-center justify-center rounded-[11px] ${item.background} ${item.color}`}
                        >
                          <Icon size={16} strokeWidth={2} />
                        </span>

                        <MoreHorizontal size={16} className="text-[#aaa5b3]" />
                      </div>

                      <p className="mt-3 text-[21px] font-bold tracking-[-0.8px] text-[#282431]">
                        {item.value}
                      </p>

                      <div className="mt-0.5 flex items-center justify-between gap-1">
                        <span className="text-[10px] font-semibold text-[#625d6d]">
                          {item.label}
                        </span>
                        <span className="text-[8px] text-[#9993a2]">
                          {item.detail}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Today's tasks */}
            <section className="mt-4 rounded-[18px] border border-[#eeeaf3] bg-white p-3.5">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-[12px] font-bold text-[#302c3a]">
                    Today&apos;s tasks
                  </h4>
                  <p className="mt-0.5 text-[9px] text-[#9690a0]">
                    Stay focused on what matters
                  </p>
                </div>

                <span className="rounded-lg bg-[#f2edff] px-2 py-1 text-[9px] font-semibold text-[#7654e8]">
                  1 / 3 done
                </span>
              </div>

              <div className="mt-3.5 divide-y divide-[#f1eef5]">
                {activities.map((activity) => (
                  <div
                    key={activity.title}
                    className="flex items-center gap-2.5 py-3 first:pt-0 last:pb-0"
                  >
                    <span
                      className={`flex size-[17px] shrink-0 items-center justify-center rounded-full border ${
                        activity.done
                          ? "border-[#7654e8] bg-[#7654e8] text-white"
                          : "border-[#d9d4e2] bg-white"
                      }`}
                    >
                      {activity.done && <Check size={11} strokeWidth={3} />}
                    </span>

                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-[10px] font-semibold ${
                          activity.done
                            ? "text-[#9993a2] line-through"
                            : "text-[#383342]"
                        }`}
                      >
                        {activity.title}
                      </p>
                    </div>

                    <span className="shrink-0 text-[9px] font-medium text-[#9690a0]">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Reminder */}
            <section className="mt-3 flex items-center gap-3 rounded-[16px] border border-[#e9e2fa] bg-[#f4f0ff] p-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-[12px] bg-white text-[#7654e8] shadow-sm">
                <Clock3 size={17} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-bold text-[#302b3c]">
                  Upcoming reminder
                </p>
                <p className="mt-0.5 truncate text-[9px] text-[#777083]">
                  Review your weekly goals
                </p>
              </div>

              <span className="shrink-0 rounded-md bg-white px-2 py-1 text-[9px] font-semibold text-[#7654e8]">
                6:00 PM
              </span>
            </section>

            {/* Small secondary shortcut */}
            <div className="mt-3 flex items-center justify-between rounded-[14px] border border-[#eeeaf3] bg-white px-3 py-2.5">
              <div className="flex items-center gap-2">
                <div className="flex size-7 items-center justify-center rounded-lg bg-[#f3efff] text-[#7654e8]">
                  <FileText size={14} />
                </div>
                <span className="text-[10px] font-semibold text-[#494454]">
                  Your notes and documents
                </span>
              </div>

              <span className="text-[10px] font-semibold text-[#7654e8]">
                View
              </span>
            </div>
          </main>

          {/* Bottom navigation */}
          <nav className="border-t border-[#eeeaf3] bg-white px-2 pb-2 pt-3">
            <div className="flex items-center justify-around">
              {[
                { label: "Home", icon: LayoutDashboard, active: true },
                { label: "Tasks", icon: ListTodo, active: false },
                { label: "Calendar", icon: CalendarDays, active: false },
                { label: "Finance", icon: Wallet, active: false },
                { label: "Goals", icon: Target, active: false },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className={`flex min-w-0 flex-col items-center gap-1 ${
                      item.active ? "text-[#7654e8]" : "text-[#a09aaa]"
                    }`}
                  >
                    <Icon size={17} strokeWidth={item.active ? 2.5 : 1.8} />
                    <span
                      className={`text-[8px] ${
                        item.active ? "font-bold" : "font-medium"
                      }`}
                    >
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Android gesture bar */}
            <div className="flex justify-center pt-3">
              <div className="h-[4px] w-20 rounded-full bg-[#292631]" />
            </div>
          </nav>
        </div>
      </div>

      {/* Floating information labels */}
      <div className="absolute -left-3 top-24 hidden items-center gap-2 rounded-xl border border-[#eeeaf3] bg-white px-3 py-2.5 shadow-[0_8px_25px_rgba(40,30,70,0.09)] sm:flex">
        <CircleCheck size={17} className="text-emerald-600" />
        <span className="text-[10px] font-semibold text-[#393443]">
          Stay on track
        </span>
      </div>

      <div className="absolute -right-3 bottom-32 hidden items-center gap-2 rounded-xl border border-[#eeeaf3] bg-white px-3 py-2.5 shadow-[0_8px_25px_rgba(40,30,70,0.09)] sm:flex">
        <Target size={17} className="text-[#7654e8]" />
        <span className="text-[10px] font-semibold text-[#393443]">
          Make progress
        </span>
      </div>
    </div>
  );
}
