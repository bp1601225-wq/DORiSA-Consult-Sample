import { useEffect, useState } from "react";
import { Mail } from "lucide-react";
import type { GridColDef } from "@mui/x-data-grid";
import type { ContactUsType } from "../../../../../GlobalTypes";
import { Reveal } from "../../../PagePrimitives";
import DataTable from "../../../../Components/DataGrid/DataGridTable";
import { useContactStore } from "../../../../Zustand/ContactZuts";
import ContactDetails from "./ContactDetails";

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

function ContactList() {
  const { Contacts, FetchContacts } = useContactStore();
  const [selectedContact, setSelectedContact] =
    useState<ContactUsType | null>(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadContacts() {
      try {
        await FetchContacts();
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadContacts();

    return () => {
      active = false;
    };
  }, [FetchContacts]);

  const columns: GridColDef[] = [
    {
      field: "name",
      headerName: "Name",
      flex: 1,
      minWidth: 170,
    },
    {
      field: "email",
      headerName: "Email",
      flex: 1.3,
      minWidth: 210,
    },
    {
      field: "service",
      headerName: "Area of interest",
      flex: 1.2,
      minWidth: 190,
    },
    {
      field: "status",
      headerName: "Status",
      width: 130,
      renderCell: (params) => {
        const status = String(params.row.status || "PENDING").toUpperCase();
        const statusClass =
          status === "PENDING"
            ? "bg-amber-50 text-amber-700"
            : status === "RESOLVED" || status === "COMPLETED"
              ? "bg-emerald-50 text-emerald-700"
              : "bg-slate-100 text-slate-600";

        return (
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass}`}>
            {status}
          </span>
        );
      },
    },
    {
      field: "createdAt",
      headerName: "Received",
      width: 190,
      renderCell: (params) => (
        <span className="text-xs font-medium text-slate-600">
          {formatDate(params.row.createdAt)}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <Reveal>
        <div>
          <div className="mb-1 flex items-center gap-2 text-sm font-medium text-amber-700">
            <Mail size={17} />
            Enquiry Management
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[#14213e]">
            Contact Enquiries
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review incoming enquiries submitted through the contact form.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h3 className="text-sm font-bold text-[#14213e]">
                All Enquiries
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {Contacts.length} enquiry records
              </p>
            </div>
          </div>

          <div className="p-3">
            <DataTable
              rows={Contacts}
              columns={columns}
              loading={loading}
              onRowClick={(params: { row: ContactUsType }) => {
                setSelectedContact(params.row);
                setIsPanelOpen(true);
              }}
            />
          </div>

          <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3">
            <p className="text-xs text-slate-500">
              DORiSA Consult · Enquiry Management
            </p>
          </div>
        </div>
      </Reveal>

      <ContactDetails
        open={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        contact={selectedContact}
      />
    </div>
  );
}

export default ContactList;
