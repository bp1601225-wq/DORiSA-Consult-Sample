
import {
  CalendarDays,
  Plus,
} from "lucide-react";

import { Reveal } from "../../../PagePrimitives";
import { Button } from "@mui/material";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import type { GridColDef } from "@mui/x-data-grid";
import DataTable from "../../../../Components/DataGrid/DataGridTable";
import { useEventStore } from "../../../../Zustand/EventsZuts";
import EventDetails from "./EventsDetails";

function AdminEventList() {
  const navigate = useNavigate();

  const { FetchEvents, Events } = useEventStore();

  const [Data, setData] = useState<any>(null);
  const [isOpen, setOpen] = useState<boolean>(false);

  useEffect(() => {
    FetchEvents();
  }, [FetchEvents]);

  const columns: GridColDef[] = [
    {
      field: "imageURL",
      headerName: "Image",
      width: 100,
      sortable: false,
   renderCell: (params) => (
  <img
    src={`${import.meta.env.VITE_API_URL}/uploads/${params.row.imageURL}`}
    alt={params.row.EventTitle}
    className="h-11 w-14 rounded-md object-cover"
  />
),
    },
    {
      field: "EventTitle",
      headerName: "Event Title",
      flex: 1,
      minWidth: 200,
    },
    {
      field: "description",
      headerName: "Description",
      flex: 1.5,
      minWidth: 250,
    },
    {
      field: "date",
      headerName: "Event Date",
      width: 150,
      renderCell: (params) => (
        <span className="text-xs font-medium text-slate-600">
          {params.row.date
            ? new Date(params.row.date + "T00:00:00").toLocaleDateString("en-GB")
            : "—"}
        </span>
      ),
    },
    {
      field: "Links",
      headerName: "Links",
      width: 110,
      sortable: false,
      renderCell: (params) => {
        const count =
          params.row.Links?.reduce(
            (total: number, item: any) =>
              total + (item.LinkUrls?.length || 0),
            0
          ) || 0;

        return (
          <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-[#B7791F]">
            {count} Links
          </span>
        );
      },
    },
  ];

  return (
    <div className="space-y-5">

      {/* Header */}
      <Reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-1 flex items-center gap-2 text-sm font-medium text-[#B7791F]">
              <CalendarDays size={17} />
              Event Management
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-[#14213e]">
              Events
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all DORiSA Consult events.
            </p>
          </div>

          <Button
            onClick={() => navigate("/admin-events")}
            variant="contained"
            startIcon={<Plus size={18} />}
            sx={{
              textTransform: "none",
              bgcolor: "#14213e",
              "&:hover": { bgcolor: "#1e3157" },
            }}
          >
            Create Event
          </Button>
        </div>
      </Reveal>

      {/* Events Table */}
      <Reveal delay={0.1}>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h3 className="text-sm font-bold text-[#14213e]">
                All Events
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                {Events.length} event records
              </p>
            </div>
          </div>

          <div className="p-3">
            <DataTable
              rows={Events}
              columns={columns}
              loading={false}
              onRowClick={(params: any) => {
                setData(params.row);
                setOpen(true);
              }}
            />
          </div>

          <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3">
            <p className="text-xs text-slate-500">
              DORiSA Consult · Event Management
            </p>
          </div>

        </div>
      </Reveal>

      {/* Right Panel */}
      <EventDetails
        open={isOpen}
        onClose={() => setOpen(false)}
        data={Data}
      />

    </div>
  );
}

export default AdminEventList;
