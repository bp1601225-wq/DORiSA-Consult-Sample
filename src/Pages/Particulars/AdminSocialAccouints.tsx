import { useState } from "react";
import {
  Camera,
  Globe,
  PlayCircle,
  Mail,
  ExternalLink,
  ArrowUpRight,
  X,
  ChevronRight,
  MessageCircle,
  Monitor,
} from "lucide-react";

const accounts = [
  {
    name: "Hostinger Mail",
    username: "DORiSA Email",
    url: "https://mail.hostinger.com/",
    icon: Mail,
    color: "#673DE6",
    category: "Email",
  },
  {
    name: "WhatsApp",
    username: "+233 24 370 4298",
    url: "https://wa.me/233243704298",
    icon: MessageCircle,
    color: "#25D366",
    category: "Communication",
  },

    {
    name: "WhatsApp",
    username: "+233 247472306",
    url: "https://wa.me/233247472306",
    icon: MessageCircle,
    color: "#25D366",
    category: "Communication",
  },
  
  {
    name: "YouTube",
    username: "DORiSA Consult",
    url: "https://www.youtube.com/@DORiSAConsult-v2q",
    icon: PlayCircle,
    color: "#FF3333",
    category: "Social Media",
  },
  {
    name: "Gmail",
    username: "Gmail Inbox",
    url: "https://mail.google.com/mail/u/0/",
    icon: Mail,
    color: "#EA4335",
    category: "Email",
  },
  {
    name: "Instagram",
    username: "@dorisa_consult",
    url: "https://www.instagram.com/dorisa_consult/",
    icon: Camera,
    color: "#E4405F",
    category: "Social Media",
  },
  {
    name: "Cloudflare",
    username: "Cloudflare Dashboard",
    url: "https://dash.cloudflare.com/",
    icon: Globe,
    color: "#F38020",
    category: "Hosting & Services",
  },

  {
  name: "Hostinger hPanel",
  username: "Hosting Dashboard",
  url: "https://hpanel.hostinger.com/",
  icon: Globe,
  color: "#673DE6",
  category: "Hosting & Services",
},
];

type Account = (typeof accounts)[number];

export default function SocialMedia() {
  const [selected, setSelected] = useState<Account | null>(null);

  const sections = [
    {
      title: "Social Media",
      description: "Manage your social presence",
      category: "Social Media",
    },
    {
      title: "Communication",
      description: "Stay connected",
      category: "Communication",
    },
    {
      title: "Email",
      description: "Access your inbox",
      category: "Email",
    },
 {
  title: "Hosting & Services",
  description: "Manage your website and hosting",
  category: "Hosting & Services",
},
  ];

  return (
    <div className="min-h-screen space-y-7 bg-white text-slate-800">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-600">
            Administration / Particulars
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-[#071B36]">
            Social Media & Accounts
          </h1>

          <p className="mt-1.5 text-sm text-slate-500">
            Your essential digital platforms, all in one place.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-lg border border-slate-100 bg-slate-50 px-3 py-2 sm:self-auto">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-xs font-medium text-slate-600">
            {accounts.length} connected links
          </span>
        </div>
      </div>

      {/* Account Sections */}
      <div className="space-y-8">
        {sections.map((section) => {
          const items = accounts.filter(
            (account) => account.category === section.category
          );

          if (!items.length) return null;

          return (
            <section key={section.category} className="space-y-4">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <h2 className="text-sm font-bold text-[#071B36]">
                    {section.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-400">
                    {section.description}
                  </p>
                </div>

                <span className="text-xs font-medium text-slate-400">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((account) => {
                  const Icon = account.icon;
                  const isSelected = selected?.name === account.name;

                  return (
                    <button
                      key={account.name}
                      type="button"
                      onClick={() => setSelected(account)}
                      className={`group flex min-w-0 items-center justify-between gap-3 rounded-xl border p-4 text-left transition-all duration-200 ${
                        isSelected
                          ? "border-amber-400 bg-amber-50/40 shadow-sm"
                          : "border-slate-100 bg-white hover:border-slate-200 hover:shadow-md"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                          style={{
                            backgroundColor: `${account.color}12`,
                          }}
                        >
                          <Icon
                            size={22}
                            strokeWidth={1.8}
                            style={{ color: account.color }}
                          />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#071B36]">
                            {account.name}
                          </p>

                          <p className="mt-1 truncate text-xs text-slate-400">
                            {account.username}
                          </p>
                        </div>
                      </div>

                      <ChevronRight
                        size={17}
                        className={`shrink-0 transition-all ${
                          isSelected
                            ? "translate-x-0.5 text-amber-600"
                            : "text-slate-300 group-hover:translate-x-0.5 group-hover:text-amber-500"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Selected Account Preview */}
      {selected && (
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-4 py-4 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              {(() => {
                const Icon = selected.icon;
                return (
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      backgroundColor: `${selected.color}12`,
                    }}
                  >
                    <Icon
                      size={21}
                      style={{ color: selected.color }}
                    />
                  </div>
                );
              })()}

              <div className="min-w-0">
                <h2 className="truncate text-sm font-bold text-[#071B36]">
                  {selected.name}
                </h2>
                <p className="truncate text-xs text-slate-400">
                  {selected.username}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={selected.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#071B36] px-3.5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#102b4d]"
              >
                Open externally
                <ArrowUpRight size={14} />
              </a>

              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-lg border border-slate-100 p-2.5 text-slate-400 transition hover:bg-slate-50 hover:text-slate-700"
                title="Close preview"
              >
                <X size={16} />
              </button>
            </div>
          </div>

          <div className="bg-slate-50 p-2 sm:p-3">
            <iframe
              key={selected.name}
              src={selected.url}
              title={`${selected.name} preview`}
              className="h-[550px] w-full rounded-lg border border-slate-100 bg-white"
              allow="clipboard-read; clipboard-write"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>

          <div className="flex items-center gap-2 px-4 py-3 sm:px-5">
            <Monitor size={14} className="shrink-0 text-slate-400" />
            <p className="text-xs text-slate-400">
              Some platforms restrict embedded viewing. Open externally if the preview is unavailable.
            </p>
          </div>
        </section>
      )}

      {/* Empty State */}
      {!selected && (
        <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 px-4 py-5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm">
            <ExternalLink size={18} className="text-amber-600" />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#071B36]">
              Quick access
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Select any account above to open its preview.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}