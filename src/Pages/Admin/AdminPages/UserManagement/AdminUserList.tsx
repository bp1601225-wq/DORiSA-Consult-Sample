
import {
  ShieldCheck,
} from "lucide-react";

import { Reveal } from "../../../PagePrimitives";
import { useEffect, useState } from "react";
import type { GridColDef } from "@mui/x-data-grid";
import DataTable from "../../../../Components/DataGrid/DataGridTable";
import { useUserStore } from "../../../../Zustand/UsersZuts";
import AdminUserPanel from "./DetailedUsers";
useUserStore

function AdminUserList() {

  const { FetchUsers, Users } = useUserStore();

  const [storedUser, setStoredUser] = useState<any>(null)

  const [openPanel, setOpenPanel]  = useState<boolean>(false)


  useEffect(() => {
    FetchUsers();
  }, [FetchUsers]);

  const columns: GridColDef[] = [
    {
      field: "name",
      headerName: "Full Name",
      flex: 1,
      minWidth: 200,
    },
    {
      field: "email",
      headerName: "Email Address",
      flex: 1.5,
      minWidth: 230,
    },
    {
      field: "role",
      headerName: "Role",
      width: 140,
      renderCell: (params) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            params.row.role === "ADMIN"
              ? "bg-amber-50 text-[#B7791F]"
              : "bg-slate-100 text-slate-600"
          }`}
        >
          {params.row.role}
        </span>
      ),
    },
    {
      field: "createdAt",
      headerName: "Date Created",
      width: 160,
      renderCell: (params) => (
        <span className="text-xs font-medium text-slate-600">
          {params.row.createdAt
            ? new Date(params.row.createdAt).toLocaleDateString("en-GB")
            : "—"}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-5">

      

      {/* Users Table */}
      <Reveal delay={0.1}>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h3 className="flex items-center gap-2 text-sm font-bold text-[#14213e]">
                <ShieldCheck size={17} />
                All Users
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                {Users.length} user records
              </p>
            </div>
          </div>

          <div className="p-3">
            <DataTable
              rows={Users}
              columns={columns}
              loading={false}
              onRowClick={(params:any)=>
              {

                setStoredUser(params.row)
                setOpenPanel(true)
              }

              }
            />
          </div>

          <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3">
            <p className="text-xs text-slate-500">
              DORiSA Consult · User Management
            </p>
          </div>

        </div>
      </Reveal>



<AdminUserPanel
  open={openPanel}
  onClose={() => setOpenPanel(false)}
  user={storedUser}
  // onSave={handleSave}
/>

    </div>
  );
}

export default AdminUserList;
