
import {
CalendarDays,
ExternalLink,
Link2,
Image as ImageIcon,
} from "lucide-react";

 

import RightPanel from "../../../../Components/RightPanel/RightPanel";

type EventDetailsProps = {
open: boolean;
onClose: () => void;
data: any;
};

function EventDetails({ open, onClose, data }: EventDetailsProps) {
const API_URL = import.meta.env.VITE_API_URL;

const links =
data?.Links?.flatMap((item: any) => item.LinkUrls || []) || [];

return (
<RightPanel open={open} title="Event Overview" onClose={onClose}>
{data && (
<div className="mx-auto max-w-4xl space-y-5">

{/* Event Image */}
<div className="overflow-hidden rounded-xl bg-slate-100">
{data.imageURL ? (
<img
src={`${API_URL}/uploads/${data.imageURL}`}
alt={data.EventTitle}
className="h-80 w-full object-contain"
/>
) : (
<div className="flex h-52 items-center justify-center">
<ImageIcon size={35} className="text-slate-300" />
</div>
)}
</div>

{/* Event Introduction */}
<div className="relative overflow-hidden rounded-xl bg-[#14213e] p-5 text-white">
<div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-amber-500/10 blur-2xl" />

<div className="relative">
<div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
<CalendarDays size={15} />
Event Information
</div>

<h2 className="text-xl font-bold leading-snug sm:text-2xl">
{data.EventTitle}
</h2>

<p className="mt-2 text-sm leading-relaxed text-slate-300">
{data.description || "No event description provided."}
</p>

<div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-300">
<span className="flex items-center gap-1.5">
<CalendarDays size={14} className="text-amber-400" />
{data.date
? new Date(data.date + "T00:00:00").toLocaleDateString("en-GB")
: "Date unavailable"}
</span>

<span className="flex items-center gap-1.5">
<Link2 size={14} className="text-amber-400" />
{links.length} Event Link(s)
</span>
</div>
</div>
</div>

{/* Event Links */}
<div>
<div className="mb-3 flex items-center justify-between">
<div>
<h3 className="text-base font-bold text-[#14213e]">
Event Links
</h3>

<p className="mt-0.5 text-xs text-slate-500">
External links associated with this event
</p>
</div>

<span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-[#B7791F]">
{links.length} Links
</span>
</div>

<div className="space-y-2.5">
{links.length ? (
links.map((url: string, index: number) => (
<div
key={`${url}-${index}`}
className="flex items-center gap-3 rounded-lg bg-white p-4 shadow-sm ring-1 ring-slate-100"
>
<div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-[#B7791F]">
    <Link2 size={17} />
</div>

<div className="min-w-0 flex-1">
    <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
    Event Link {index + 1}
    </p>

    <p className="mt-1 truncate text-xs font-medium text-slate-700">
    {url}
    </p>
</div>

<a
    href={url}
    target="_blank"
    rel="noreferrer"
    className="rounded-md p-2 text-[#B7791F] transition hover:bg-amber-50"
    title="Open link"
>
    <ExternalLink size={16} />
</a>
</div>
))
) : (
<div className="rounded-lg bg-white px-4 py-8 text-center shadow-sm ring-1 ring-slate-100">
<Link2 size={25} className="mx-auto text-slate-300" />

<p className="mt-2 text-sm font-semibold text-slate-600">
No event links available
</p>
</div>
)}
</div>
</div>

</div>
)}
</RightPanel>
);
}

export default EventDetails;
