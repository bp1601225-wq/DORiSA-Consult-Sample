import {
  CalendarDays,
  Mail,
  MessageSquareText,
  Phone,
  UserRound,
} from "lucide-react";
import type { ContactUsType } from "../../../../../GlobalTypes";
import RightPanel from "../../../../Components/RightPanel/RightPanel";

type ContactDetailsProps = {
  open: boolean;
  onClose: () => void;
  contact: ContactUsType | null;
};

function formatDate(value?: string) {
  if (!value) return "—";

  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "—"
    : date.toLocaleString("en-GB", {
        dateStyle: "medium",
        timeStyle: "short",
      });
}

function ContactDetails({ open, onClose, contact }: ContactDetailsProps) {
  const status = String(contact?.status || "PENDING").toUpperCase();

  return (
    <RightPanel open={open} title="Enquiry Details" onClose={onClose}>
      {contact && (
        <div className="mx-auto max-w-4xl space-y-5">
          <section className="relative overflow-hidden rounded-xl bg-[#14213e] p-5 text-white">
            <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-amber-500/10 blur-2xl" />
            <div className="relative">
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                <MessageSquareText size={15} />
                Contact enquiry
              </div>
              <h2 className="text-xl font-bold leading-snug sm:text-2xl">
                {contact.name}
              </h2>
              <p className="mt-2 text-sm text-slate-300">{contact.service}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs">
                <span
                  className={`rounded-full px-3 py-1 font-semibold ${
                    status === "PENDING"
                      ? "bg-amber-400/15 text-amber-300"
                      : "bg-white/10 text-slate-200"
                  }`}
                >
                  {status}
                </span>
                <span className="flex items-center gap-1.5 text-slate-300">
                  <CalendarDays size={14} className="text-amber-400" />
                  Received {formatDate(contact.createdAt)}
                </span>
              </div>
            </div>
          </section>

          <section className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
            <h3 className="text-base font-bold text-[#14213e]">
              Contact information
            </h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <UserRound size={16} className="mt-0.5 text-amber-600" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    Organisation
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {contact.organisation || "—"}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={16} className="mt-0.5 text-amber-600" />
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    Email address
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 block break-all text-sm font-medium text-slate-700 hover:text-amber-700"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={16} className="mt-0.5 text-amber-600" />
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                    Phone
                  </p>
                  {contact.phone ? (
                    <a
                      href={`tel:${contact.phone}`}
                      className="mt-1 block text-sm font-medium text-slate-700 hover:text-amber-700"
                    >
                      {contact.phone}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-medium text-slate-700">—</p>
                  )}
                </div>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  Preferred response
                </p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {contact.preferredContact || "—"}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  Expected timeline
                </p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {contact.timeline || "—"}
                </p>
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  Last updated
                </p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {formatDate(contact.updatedAt)}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
            <h3 className="text-base font-bold text-[#14213e]">
              Enquiry message
            </h3>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">
              {contact.message || "No message provided."}
            </p>
          </section>
        </div>
      )}
    </RightPanel>
  );
}

export default ContactDetails;
