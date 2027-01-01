
import { useEffect, useMemo, useState } from "react";
import {
CalendarDays,
ChevronLeft,
ChevronRight,
LoaderCircle,
UserRound,
GraduationCap,
} from "lucide-react";
import { useEventStore } from "../../Zustand/EventsZuts";
import { useSpeakerStore } from "../../Zustand/SpeakersZuts";
import { Reveal } from "../PagePrimitives";

function formatEventDate(value?: string) {
if (!value) return "Date to be announced";

const date = new Date(
  /^\d{4}-\d{2}-\d{2}$/.test(value) ? `${value}T00:00:00` : value
);

return Number.isNaN(date.getTime())
  ? value
  : date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function SpeakersAndProfile() {
const speakers = useSpeakerStore((state) => state.Speakers);
const fetchSpeakers = useSpeakerStore((state) => state.FetchSpeakers);

const events = useEventStore((state) => state.Events);
const fetchEvents = useEventStore((state) => state.FetchEvents);

const [loading, setLoading] = useState(true);
const [expandedEdition, setExpandedEdition] = useState<string | null>(null);

useEffect(() => {
  let active = true;

  Promise.all([fetchSpeakers(), fetchEvents()]).finally(() => {
    if (active) setLoading(false);
  });

  return () => {
    active = false;
  };
}, [fetchSpeakers, fetchEvents]);

// Group and sort speakers by edition
const editionGroups = useMemo(
  () =>
    Object.entries(
      Object.groupBy(
        speakers,
        (speaker) => speaker.Edition?.trim() || "Other editions"
      )
    )
      .map(([edition, editionSpeakers]) => ({
        edition,
        speakers: editionSpeakers!,
      }))
      .sort(
        (a, b) =>
          Number(b.edition.match(/\d+/)?.[0] || 0) -
          Number(a.edition.match(/\d+/)?.[0] || 0)
      ),
  [speakers]
);


// Select the first edition automatically
useEffect(() => {
  if (editionGroups.length && !editionGroups.some(
    (group) => group.edition === expandedEdition
  )) {
    setExpandedEdition(editionGroups[0].edition);
  }
}, [editionGroups, expandedEdition]);


const activeIndex = editionGroups.findIndex(
  (group) => group.edition === expandedEdition
);

const activeGroup = editionGroups[activeIndex];

const activeEvent = activeGroup?.speakers
  .map((speaker) => {
    const event = events.find(
      (item) => item.id?.toString() === speaker.EventId
    );

    return {
      title: speaker.Event?.EventTitle || event?.EventTitle,
      date: speaker.Event?.date || event?.date,
      description:
        speaker.Event?.description || event?.description,
    };
  })
  .find((event) => event.title);

const getImage = (image?: string) => {
  if (!image) return "";

  return image.startsWith("http")
    ? image
    : import.meta.env.VITE_API_URL
      ? `${import.meta.env.VITE_API_URL}/uploads/${image}`
      : "";
};

return (
  <main className="min-h-screen">
    {/* INTRODUCTION */}
    <Reveal className="relative overflow-hidden border-b border-[#e9e2d7] bg-white">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12">
        <div className="max-w-3xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-9 bg-amber-400" />
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-400">
              DORiSA Business Advocacy Forum
            </p>
          </div>

          <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#14213e] sm:text-5xl lg:text-6xl">
            The people behind
            <span className="block font-normal text-amber-400">
              the conversations.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
            Meet the distinguished professionals, industry leaders and
            thought leaders contributing their expertise to our Business
            Advocacy Forum & Counselling Series.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-10 border-t border-[#e9e2d7] pt-7">
          <div>
            <p className="text-3xl font-semibold tracking-tight text-[#14213e]">
              {String(speakers.length).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Featured speakers
            </p>
          </div>

          <div className="h-10 w-px bg-[#e9e2d7]" />

          <div>
            <p className="text-3xl font-semibold tracking-tight text-[#14213e]">
              {String(editionGroups.length).padStart(2, "0")}
            </p>
            <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
              Forum editions
            </p>
          </div>
        </div>
      </div>
    </Reveal>

    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 lg:px-12">
      {loading ? (
        <div className="flex min-h-72 flex-col items-center justify-center gap-4">
          <LoaderCircle size={30} className="animate-spin text-amber-700" />
          <p className="text-sm text-slate-500">
            Loading speaker profiles...
          </p>
        </div>
      ) : editionGroups.length ? (
        <>
          {/* SECTION HEADING */}
          <Reveal className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700">
                Explore the archive
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-[#14213e] sm:text-3xl">
                Browse by edition
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Select an edition to explore its speakers.
              </p>
            </div>

            <p className="text-xs font-medium text-slate-400">
              {editionGroups.length} editions available
            </p>
          </Reveal>

          {/* EDITION NAVIGATION */}
          <Reveal
            className="mb-12 overflow-x-auto border-y border-[#e3dbce]"
            delay={0.1}
          >
            <div className="flex min-w-max">
              {editionGroups.map((group, index) => {
                const isActive = expandedEdition === group.edition;

                return (
                  <button
                    key={group.edition}
                    type="button"
                    onClick={() => setExpandedEdition(group.edition)}
                    aria-pressed={isActive}
                    className={`group relative flex min-w-[170px] flex-col items-start px-5 py-5 text-left transition sm:min-w-[205px] sm:px-7 ${isActive
                        ? "bg-[#14213e] text-white"
                        : "bg-transparent text-[#14213e] hover:bg-white"
                      }`}
                  >
                    {/* <span
                      className={`text-[10px] font-bold uppercase tracking-[0.18em] ${isActive ? "text-amber-400" : "text-amber-700"
                        }`}
                    >
                      Edition {String(index + 1).padStart(2, "0")}
                    </span> */}

                        <span className="text-amber-400 font-bold tracking-wider">
                          Business Advocary Forum
                        </span>
                    <span className="mt-2 max-w-[175px] truncate text-sm font-semibold">
                      {group.edition}
                    </span>

                    <span
                      className={`mt-2 text-[11px] ${isActive ? "text-slate-300" : "text-slate-400"
                        }`}
                    >
                      {group.speakers.length} speakers
                    </span>

                    <span
                      className={`absolute bottom-0 left-0 h-[3px] w-full transition ${isActive ? "bg-amber-600" : "bg-transparent"
                        }`}
                    />
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* SELECTED EDITION */}
          {activeGroup && (
            <Reveal
              key={activeGroup.edition}
              className="block"
              delay={0.15}
            >
              <Reveal
                className="mb-10 grid gap-8 border-b border-[#e3dbce] pb-9 lg:grid-cols-[1fr_auto] lg:items-end"
                delay={0.1}
              >
                <div className="max-w-3xl">
                  <div className="mb-3 flex items-center gap-2 text-amber-700">
                    <CalendarDays size={15} />
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em]">
                      Selected forum edition
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold tracking-tight text-[#14213e] sm:text-3xl">
                    {activeGroup.edition}
                  </h3>

                  <p className="mt-3 text-sm font-medium text-slate-600">
                    {activeEvent?.title || "Business Advocacy Forum"}
                  </p>

                  {activeEvent?.description && (
                    <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-500">
                      {activeEvent.description}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap gap-6 lg:justify-end">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      Forum date
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#14213e]">
                      {formatEventDate(activeEvent?.date)}
                    </p>
                  </div>

                  <div className="h-10 w-px bg-[#e3dbce]" />

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                      Contributors
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#14213e]">
                      {String(activeGroup.speakers.length).padStart(2, "0")}{" "}
                      speakers
                    </p>
                  </div>
                </div>
              </Reveal>

              {/* SPEAKER HEADER */}
              <Reveal
                className="mb-8 flex flex-wrap items-center justify-between gap-4"
                delay={0.15}
              >
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700">
                    The contributors
                  </p>
                  <h4 className="mt-2 text-xl font-semibold text-[#14213e]">
                    Speakers & Profiles
                  </h4>
                </div>

                <span className="text-xs text-slate-400">
                  {activeGroup.speakers.length} profiles
                </span>
              </Reveal>

              {/* SPEAKER PROFILES */}
              {/* SPEAKER PROFILES */}
              <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {activeGroup.speakers.map((speaker, index) => (
                  <div
                    key={speaker.id || `${speaker.SpeakerName}-${index}`}
                    className="min-w-0"
                  >
                    <article className="group min-w-0">
                      <div className="relative aspect-[4/4.5] overflow-hidden bg-[#e9e4da]">
                        {getImage(speaker.SpeakerImageURL) ? (
                          <img
                            key={speaker.SpeakerImageURL}
                            src={getImage(speaker.SpeakerImageURL)}
                            alt={speaker.SpeakerName}
                            loading="eager"
                            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                            onError={(e) => {
                              console.error("Speaker image failed:", e.currentTarget.src);
                            }}
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center">
                            <UserRound
                              size={64}
                              strokeWidth={1}
                              className="text-slate-300"
                            />
                          </div>
                        )}

                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#14213e]/80 to-transparent px-5 pb-5 pt-12">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300">
                            Speaker {String(index + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>

                      <div className="pt-5">
                        <h5 className="text-xl font-semibold leading-snug tracking-tight text-[#14213e]">
                          {speaker.SpeakerName}
                        </h5>

                        <div className="mt-4 flex items-start gap-3">
                          <GraduationCap
                            size={17}
                            className="mt-0.5 shrink-0 text-amber-700"
                          />

                          <div>
                            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400">
                              Qualifications
                            </p>
                            <p className="mt-1 text-xs font-medium leading-6 text-slate-600">
                              {speaker.Qualification || "Qualification unavailable"}
                            </p>
                          </div>
                        </div>

                        <div className="my-5 h-px w-full bg-[#e3dbce]" />

                        <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.2em] text-amber-700">
                          About the speaker
                        </p>

                        <p className="whitespace-pre-line text-sm leading-7 text-slate-500 h-130 overflow-y-scroll">
                          {speaker.Biography || "Biography unavailable."}
                        </p>
                      </div>
                    </article>
                  </div>
                ))}
              </div>

              {/* EDITION NAVIGATION */}
              <Reveal
                className="mt-16 flex items-center justify-between border-t border-[#e3dbce] pt-6"
                delay={0.15}
              >
                <button
                  type="button"
                  disabled={activeIndex <= 0}
                  onClick={() =>
                    setExpandedEdition(editionGroups[activeIndex - 1].edition)
                  }
                  className="flex items-center gap-2 text-xs font-semibold text-[#14213e] transition hover:text-amber-700 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <ChevronLeft size={17} />
                  Previous edition
                </button>

                <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                  {activeIndex + 1} / {editionGroups.length}
                </span>

                <button
                  type="button"
                  disabled={activeIndex >= editionGroups.length - 1}
                  onClick={() =>
                    setExpandedEdition(editionGroups[activeIndex + 1].edition)
                  }
                  className="flex items-center gap-2 text-xs font-semibold text-[#14213e] transition hover:text-amber-700 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  Next edition
                  <ChevronRight size={17} />
                </button>
              </Reveal>
            </Reveal>
          )}
        </>
      ) : (
        <div className="py-24 text-center">
          <UserRound
            size={42}
            strokeWidth={1}
            className="mx-auto text-slate-300"
          />
          <h3 className="mt-5 text-lg font-semibold text-[#14213e]">
            No speaker profiles yet
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Speaker profiles will appear here when they become available.
          </p>
        </div>
      )}
    </div>
  </main>
);
}
