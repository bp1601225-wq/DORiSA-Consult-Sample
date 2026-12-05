
import {
  CalendarDays,
  Plus,
} from "lucide-react";

import { Reveal } from "../../../PagePrimitives";
import { Button } from "@mui/material";
import { useNavigate } from "react-router";
import { useSessionStore } from "../../../../Zustand/SessionZuts";
import {  useEffect, useState } from "react";
import type { GridColDef } from "@mui/x-data-grid";
import DataTable from "../../../../Components/DataGrid/DataGridTable";
import RightPanel from "../../../../Components/RightPanel/RightPanel";
import SessionDetails from "./SessionsRightPanel";

function AdminSessionList() {
  const navigate = useNavigate();

  const { FetchSessions, Sessions } = useSessionStore();
const [Data, setData] = useState<any>(null);
  const [isOpen, setOpen]  = useState<boolean>(false)


// console.log(`Data available is`, Data)

  useEffect(() => {
    FetchSessions();
  }, [FetchSessions]);

  const columns: GridColDef[] = [
    {
      field: "title",
      headerName: "Session Title",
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
      field: "programmes",
      headerName: "Programmes",
      flex: 1,
      minWidth: 180,
      sortable: false,
      renderCell: (params) => {
        const programmes = params.row.details?.map(
          (item: any) => item.ProgrameName
        ) || [];

        return (
          <span className="text-xs font-medium text-slate-600">
            {programmes.join(", ")}
          </span>
        );
      },
    },
    {
      field: "edition",
      headerName: "Edition",
      width: 130,
      renderCell: (params) => (
        <span className="text-xs font-medium text-blue-700">
          {params.row.details?.[0]?.Edition || "—"}
        </span>
      ),
    },
    {
      field: "date",
      headerName: "Session Date",
      width: 140,
      renderCell: (params) => {
        const date = params.row.details?.[0]?.Date;

        return (
          <span className="text-xs text-slate-600">
            {date
              ? new Date(date).toLocaleDateString("en-GB")
              : "—"}
          </span>
        );
      },
    },
    {
      field: "details",
      headerName: "Details",
      width: 100,
      sortable: false,
      renderCell: (params) => (
        <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {params.row.details?.length || 0} Items
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-5">

      {/* Header */}
      <Reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-1 flex items-center gap-2 text-sm font-medium text-blue-600">
              <CalendarDays size={17} />
              Session Management
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-[#14213e]">
              Sessions
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all sessions and programme records.
            </p>
          </div>

          <Button
            onClick={() => navigate("/admin-sessions")}
            variant="contained"
            startIcon={<Plus size={18} />}
            sx={{
              textTransform: "none",
            
            }}
          >
            Create Session
          </Button>
        </div>
      </Reveal>

      {/* Sessions Table */}
      <Reveal delay={0.1}>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h3 className="text-sm font-bold text-[#14213e]">
                All Sessions
              </h3>
              <p className="mt-1 text-xs text-slate-500">
                {Sessions.length} session records
              </p>
            </div>
          </div>

          <div className="p-3">
            <DataTable
              rows={Sessions}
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
              DORiSA Consult · Session Management
            </p>
          </div>

        </div>
      </Reveal>



{/* RighPanel */}
<SessionDetails
  open={isOpen}
  onClose={() => setOpen(false)}
  data={Data}
/>


    </div>
  );
}

export default AdminSessionList;
