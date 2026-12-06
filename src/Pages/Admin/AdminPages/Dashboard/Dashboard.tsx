
import { useEffect, useState } from "react";
import {
Users,
CalendarDays,
Mic2,
Video,
RefreshCw,
} from "lucide-react";
import { handleAxiosError } from "../../../../Configuration/HandleAxiosError";
import API from "../../../../Configuration/API";
import type { DashboardData } from "../../../../../GlobalTypes";
import { Reveal } from "../../../PagePrimitives";

const stats = [
{
title: "Total Users",
key: "totalUsers",
description: "Registered platform users",
icon: Users,
},
{
title: "Total Events",
key: "totalEvents",
description: "Events created",
icon: CalendarDays,
},
{
title: "Total Speakers",
key: "totalSpeakers",
description: "Speaker across all events",
icon: Mic2,
},
{
title: "Total Sessions",
key: "totalSessions",
description: "Recorded sessions",
icon: Video,
},
] as const;

const formatDate = (date: string) =>
new Date(date).toLocaleDateString("en-GB", {
day: "2-digit",
month: "short",
year: "numeric",
});

export default function Dashboard() {
const [dashboard, setDashboard] = useState<DashboardData | null>(null);
const [loading, setLoading] = useState(true);

const FetchDashboard = async () => {
try {
const response = await API.get("/dorisa-dashboard");
setDashboard(response.data.data);
} catch (error) {
handleAxiosError(error);
} finally {
setLoading(false);
}
};

useEffect(() => {
FetchDashboard();
}, []);

return (
<main className="min-h-screen  px-5 py-8 sm:px-8 lg:px-10">
<div className="mx-auto max-w-[1500px]">

{/* HEADER */}
<Reveal>
    <header className="mb-10 flex flex-col justify-between gap-5 border-b border-[#14213E]/10 pb-7 sm:flex-row sm:items-end">
    <div className="border-l-4 rounded-lg border-green-600 p-2 ">
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.3em] text-amber-600">
        DORiSA CONSULT
        </p>

        <h1 className="text-3xl font-semibold tracking-[-0.05em]  sm:text-2xl">
        Welcome to your dashboard.
        </h1>

        <p className="mt-2 text-sm text-slate-500">
        A clear view of your organisation's digital activity.
        </p>
    </div>

    <button
        onClick={() => {
        setLoading(true);
        FetchDashboard();
        }}
        disabled={loading}
        className="flex items-center gap-2 self-start border-b border-[#14213E]/30 pb-2 text-xs font-semibold text-[#14213E] transition hover:border-amber-600 hover:text-amber-600 disabled:opacity-50 sm:self-auto"
    >
        <RefreshCw
        size={14}
        className={loading ? "animate-spin" : ""}
        />
        Refresh data
    </button>
    </header>
</Reveal>

{/* OVERVIEW */}
<Reveal delay={0.1}>
    <section className="mb-12">
    <div className="mb-5 flex items-center justify-between">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#14213E]">
        At a glance
        </h2>

        <span className="text-xs text-slate-400">
        Platform overview
        </span>
    </div>

    <div className="grid grid-cols-2 border-y border-[#14213E]/10 lg:grid-cols-4">
        {stats.map((stat, index) => {
        const Icon = stat.icon;
        const value = dashboard?.[stat.key] ?? 0;

        return (
            <Reveal
            key={stat.key}
            delay={index * 0.1}
            className={`group py-7 pr-4 ${
                index % 2 === 0 ? "border-r" : ""
            } border-[#14213E]/10 lg:border-r lg:px-7 lg:first:pl-0 lg:last:border-r-0`}
            >
            <div className="mb-7 flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500">
                {stat.title}
                </span>

                <Icon
                size={17}
                strokeWidth={1.5}
                className="text-amber-600 transition-transform duration-300 group-hover:-translate-y-1"
                />
            </div>

            <p className="text-4xl font-semibold tracking-[-0.06em] text-[#14213E] sm:text-5xl">
                {loading ? "—" : value.toLocaleString()}
            </p>

            <p className="mt-2 text-[11px] text-slate-400">
                {stat.description}
            </p>
            </Reveal>
        );
        })}
    </div>
    </section>
</Reveal>

{/* LOWER CONTENT */}
<Reveal delay={0.15}>
    <section className="grid gap-10 lg:grid-cols-[1fr_320px]">

    {/* RECENT EVENTS */}
    <div>
        <div className="mb-5 flex items-end justify-between">
        <div>
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-green-600">
            Latest activity
            </p>

            <h2 className="text-xl font-semibold tracking-tight text-indigo-500">
            Recent events
            </h2>
        </div>

        <span className="text-xs text-slate-400">
            {dashboard?.recentEvents.length ?? 0} records
        </span>
        </div>

        <div className="border-t border-[#14213E]/15">
        {loading ? (
            <div className="space-y-5 py-6">
            {[1, 2, 3].map((item) => (
                <div
                key={item}
                className="h-14 animate-pulse bg-white"
                />
            ))}
            </div>
        ) : dashboard?.recentEvents.length ? (
            dashboard.recentEvents.map((event, index) => (
            <Reveal key={event.id} delay={index * 0.08}>
                <div className="group flex flex-col gap-3 border-b border-[#14213E]/10 py-5 transition hover:bg-white/60 sm:flex-row sm:items-center sm:justify-between sm:px-3">
                <div className="flex min-w-0 items-start gap-4">
                    <span className="pt-1 text-xs font-semibold tabular-nums text-amber-600">
                    {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0">
                    <h3 className="max-w-2xl text-sm font-semibold leading-6 text-[#14213E] transition group-hover:text-amber-600">
                        {event.EventTitle}
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                        Created {formatDate(event.createdAt)}
                    </p>
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 pl-8 text-xs text-slate-500 sm:pl-0">
                    <CalendarDays
                    size={13}
                    className="text-amber-600"
                    />
                    {formatDate(event.date)}
                </div>
                </div>
            </Reveal>
            ))
        ) : (
            <p className="py-12 text-center text-sm text-slate-400">
            No events available.
            </p>
        )}
        </div>
    </div>

    {/* MONTHLY SUMMARY */}
    <Reveal delay={0.2}>
        <aside className="relative flex min-h-[290px] flex-col justify-between overflow-hidden bg-[#14213E] p-7 text-white">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-amber-600/20" />

        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-amber-600/20" />

        <div className="relative">
            <div className="mb-8 flex items-center justify-between">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-600">
                Monthly overview
            </p>

            <Users size={18} className="text-amber-600" />
            </div>

            <p className="text-6xl font-semibold tracking-[-0.06em]">
            {loading
                ? "—"
                : (dashboard?.newUsersThisMonth ?? 0).toLocaleString()}
            </p>

            <p className="mt-3 text-sm text-slate-300">
            New user registrations
            </p>
        </div>

        <div className="relative mt-12 border-t border-white/15 pt-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-400">
            Reporting period
            </p>

            <p className="mt-2 text-sm font-medium text-white">
            {new Date().toLocaleDateString("en-GB", {
                month: "long",
                year: "numeric",
            })}
            </p>
        </div>
        </aside>
    </Reveal>
    </section>
</Reveal>

{/* FOOTER */}
<Reveal delay={0.1}>
    <footer className="mt-14 flex items-center justify-between border-t border-[#14213E]/10 pt-5">
    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#14213E]/60">
        DORiSA Consult
    </p>

    <p className="text-[10px] text-slate-400">
        Administration overview
    </p>
    </footer>
</Reveal>

</div>
</main>
);
}
