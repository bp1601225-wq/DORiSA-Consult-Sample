
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  UserRound,
  Users,
  GraduationCap,
} from "lucide-react";
import type { SpeakerProfileRecord } from "../../../GlobalTypes";
import { useEventStore } from "../../Zustand/EventsZuts";
import { useSpeakerStore } from "../../Zustand/SpeakersZuts";
import { Reveal } from "../PagePrimitives";

type EditionGroup = {
  edition: string;
  speakers: SpeakerProfileRecord[];
};

function formatEventDate(value?: string) {
  if (!value) return "Date to be announced";

  const dateValue = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? `${value}T00:00:00`
    : value;

  const date = new Date(dateValue);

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

    async function loadProfiles() {
      try {
        await Promise.all([fetchSpeakers(), fetchEvents()]);
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadProfiles();

    return () => {
      active = false;
    };
  }, [fetchEvents, fetchSpeakers]);

  const editionGroups = useMemo(() => {
    const grouped = new Map<string, SpeakerProfileRecord[]>();

    speakers.forEach((speaker) => {
      const edition = speaker.Edition?.trim() || "Other editions";

      if (!grouped.has(edition)) grouped.set(edition, []);

      grouped.get(edition)!.push(speaker);
    });

    return Array.from(grouped, ([edition, editionSpeakers]) => ({
      edition,
      speakers: editionSpeakers,
    })).sort((a, b) => {
      const getNumber = (value: string) =>
        Number(value.match(/\d+/)?.[0] || 0);

      return getNumber(b.edition) - getNumber(a.edition);
    });
  }, [speakers]);

  // Automatically select the first edition
  useEffect(() => {
    if (editionGroups.length > 0 && !expandedEdition) {
      setExpandedEdition(editionGroups[0].edition);
    }
  }, [editionGroups, expandedEdition]);

  function getImage(image?: string) {
    if (!image) return "";

    if (image.startsWith("http")) return image;

    const apiUrl = import.meta.env.VITE_API_URL;

    return apiUrl ? `${apiUrl}/uploads/${image}` : "";
  }

  function getEditionEvent(group: EditionGroup) {
    for (const speaker of group.speakers) {
      const event = events.find(
        (item) => item.id?.toString() === speaker.EventId
      );

      const title = speaker.Event?.EventTitle || event?.EventTitle;

      if (title) {
        return {
          title,
          date: speaker.Event?.date || event?.date,
          description:
            speaker.Event?.description || event?.description,
        };
      }
    }

    return undefined;
  }

  const activeGroup = editionGroups.find(
    (group) => group.edition === expandedEdition
  );

  const activeEvent = activeGroup
    ? getEditionEvent(activeGroup)
    : undefined;

  return (
    <main className="min-h-screen ">
      {/* INTRODUCTION */}
      <Reveal className="relative overflow-hidden border-b border-[#e9e2d7] bg-white">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20 lg:px-12">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-amber-600" />
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-amber-700">
                DORiSA Business Advocacy Forum
              </p>
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.12] tracking-tight text-[#14213e] sm:text-5xl lg:text-6xl">
              The people behind
              <span className="block font-normal text-amber-700">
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
            <LoaderCircle
              size={30}
              className="animate-spin text-amber-700"
            />
            <p className="text-sm text-slate-500">
              Loading speaker profiles...
            </p>
          </div>
        ) : editionGroups.length > 0 ? (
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

            {/* HORIZONTAL EDITION NAVIGATION */}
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
                      className={`group relative flex min-w-[170px] flex-col items-start px-5 py-5 text-left transition sm:min-w-[205px] sm:px-7 ${
                        isActive
                          ? "bg-[#14213e] text-white"
                          : "bg-transparent text-[#14213e] hover:bg-white"
                      }`}
                    >
                      <span
                        className={`text-[10px] font-bold uppercase tracking-[0.18em] ${
                          isActive ? "text-amber-400" : "text-amber-700"
                        }`}
                      >
                        Edition {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="mt-2 max-w-[175px] truncate text-sm font-semibold">
                        {group.edition}
                      </span>

                      <span
                        className={`mt-2 text-[11px] ${
                          isActive ? "text-slate-300" : "text-slate-400"
                        }`}
                      >
                        {group.speakers.length} speakers
                      </span>

                      <span
                        className={`absolute bottom-0 left-0 h-[3px] w-full transition ${
                          isActive ? "bg-amber-600" : "bg-transparent"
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
                {/* EDITION DETAILS */}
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

                {/* SPEAKER SECTION HEADER */}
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
                <Reveal
                  className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
                  delay={0.2}
                >
                  {activeGroup.speakers.map((speaker, index) => {
                    const imageUrl = getImage(speaker.SpeakerImageURL);

                    return (
                      <Reveal
                        key={
                          speaker.id ||
                          `${activeGroup.edition}-${speaker.SpeakerName}-${index}`
                        }
                        className="min-w-0"
                        delay={index * 0.08}
                      >
                        <article className="group min-w-0">
                          {/* IMAGE */}
                          <div className="relative aspect-[4/4.5] overflow-hidden bg-[#e9e4da]">
                            {imageUrl ? (
                              <img
                                src={imageUrl}
                                alt={speaker.SpeakerName}
                                loading="lazy"
                                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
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

                          {/* PROFILE DETAILS */}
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
                                  {speaker.Qualification ||
                                    "Qualification unavailable"}
                                </p>
                              </div>
                            </div>

                            <div className="my-5 h-px w-full bg-[#e3dbce]" />

                            <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.2em] text-amber-700">
                              About the speaker
                            </p>

                            <p className="whitespace-pre-line text-sm leading-7 text-slate-500">
                              {speaker.Biography ||
                                "Biography unavailable."}
                            </p>
                          </div>
                        </article>
                      </Reveal>
                    );
                  })}
                </Reveal>

                {/* EDITION NAVIGATION FOOTER */}
                <Reveal
                  className="mt-16 flex items-center justify-between border-t border-[#e3dbce] pt-6"
                  delay={0.15}
                >
                  <button
                    type="button"
                    disabled={
                      editionGroups.findIndex(
                        (g) => g.edition === expandedEdition
                      ) === 0
                    }
                    onClick={() => {
                      const current = editionGroups.findIndex(
                        (g) => g.edition === expandedEdition
                      );

                      if (current > 0) {
                        setExpandedEdition(
                          editionGroups[current - 1].edition
                        );
                      }
                    }}
                    className="flex items-center gap-2 text-xs font-semibold text-[#14213e] transition hover:text-amber-700 disabled:cursor-not-allowed disabled:opacity-30"
                  >
                    <ChevronLeft size={17} />
                    Previous edition
                  </button>

                  <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                    {editionGroups.findIndex(
                      (g) => g.edition === expandedEdition
                    ) + 1}{" "}
                    / {editionGroups.length}
                  </span>

                  <button
                    type="button"
                    disabled={
                      editionGroups.findIndex(
                        (g) => g.edition === expandedEdition
                      ) === editionGroups.length - 1
                    }
                    onClick={() => {
                      const current = editionGroups.findIndex(
                        (g) => g.edition === expandedEdition
                      );

                      if (current < editionGroups.length - 1) {
                        setExpandedEdition(
                          editionGroups[current + 1].edition
                        );
                      }
                    }}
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
