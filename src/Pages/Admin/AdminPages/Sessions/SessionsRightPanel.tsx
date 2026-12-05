
import { CalendarDays, ExternalLink, PlayCircle, Layers3 } from "lucide-react";
import RightPanel from "../../../../Components/RightPanel/RightPanel";

type SessionDetailsProps = {
  open: boolean;
  onClose: () => void;
  data: any;
};

function SessionDetails({ open, onClose, data }: SessionDetailsProps) {
  return (
    <RightPanel open={open} title="Session Overview" onClose={onClose}>
      {data && (
        <div className="mx-auto max-w-4xl space-y-5">
          {/* Session Introduction */}
          <div className="relative overflow-hidden rounded-xl bg-[#14213e] p-5 text-white">
            <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-amber-500/10 blur-2xl" />
            <div className="relative">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                <Layers3 size={15} />
                Session Information
              </div>
              <h2 className="max-w-2xl text-xl font-bold leading-snug sm:text-2xl">
                {data.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
                {data.description || "No session description provided."}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <Layers3 size={14} className="text-amber-400" />
                  {data.details?.length || 0} Programme(s)
                </span>
                {data.YoutubeLink && (
                  <a
                    href={data.YoutubeLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-2 font-semibold text-amber-300 transition hover:bg-white/20"
                  >
                    <PlayCircle size={15} />
                    Watch Session
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Programme Details */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#14213e]">
                  Programme Details
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  Information associated with this session
                </p>
              </div>
              <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-[#B7791F]">
                {data.details?.length || 0} Items
              </span>
            </div>

            <div className="space-y-2.5">
              {data.details?.length ? (
                data.details.map((item: any, index: number) => (
                  <div
                    key={item.id || index}
                    className="rounded-lg bg-white p-4 shadow-sm ring-1 ring-slate-100 transition hover:shadow-md"
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-sm font-bold text-[#B7791F]">
                        {String(index + 1).padStart(2, "0")}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-bold text-[#14213e]">
                          {item.ProgrameName || "Untitled Programme"}
                        </h4>

                        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                              Edition
                            </p>
                            <p className="mt-1 text-xs font-semibold text-slate-700">
                              {item.Edition || "—"}
                            </p>
                          </div>

                          <div>
                            <p className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                              <CalendarDays size={11} />
                              Date
                            </p>
                            <p className="mt-1 text-xs font-semibold text-slate-700">
                              {item.Date
                                ? new Date(item.Date).toLocaleDateString("en-GB")
                                : "—"}
                            </p>
                          </div>

                          <div className="col-span-2 sm:col-span-1">
                            <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                              Powered By
                            </p>
                            <p className="mt-1 text-xs font-semibold text-slate-700">
                              {item.PoweredBy || "—"}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="rounded-lg bg-white px-4 py-8 text-center shadow-sm ring-1 ring-slate-100">
                  <Layers3 size={25} className="mx-auto text-slate-300" />
                  <p className="mt-2 text-sm font-semibold text-slate-600">
                    No programme details available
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

export default SessionDetails;
