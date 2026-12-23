
import {
  Users,
  Plus,
} from "lucide-react";

import { Reveal } from "../../../PagePrimitives";
import { Button } from "@mui/material";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import type { GridColDef } from "@mui/x-data-grid";
import DataTable from "../../../../Components/DataGrid/DataGridTable";
import { useSpeakerStore } from "../../../../Zustand/SpeakersZuts";
import SpeakerDetails from "./SpeakerDetails";

function SpeakersAndProfilesList() {
  const navigate = useNavigate();

  const { FetchSpeakers, Speakers } = useSpeakerStore();

  const [SelectedSpeakerId, setSelectedSpeakerId] = useState<string | null>(null);
  const [isOpen, setOpen] = useState<boolean>(false);

  // Always get the latest speaker data from Zustand
  const Data = Speakers.find(
    (speaker: any) => speaker.id === SelectedSpeakerId
  );

  useEffect(() => {
    FetchSpeakers();
  }, [FetchSpeakers]);

  const columns: GridColDef[] = [
    {
      field: "SpeakerImageURL",
      headerName: "Image",
      width: 100,
      sortable: false,
      renderCell: (params) => (
        <img
          src={`${import.meta.env.VITE_API_URL}/uploads/${params.row.SpeakerImageURL}`}
          alt={params.row.SpeakerName}
          className="h-11 w-14 rounded-md object-cover"
        />
      ),
    },
    {
      field: "SpeakerName",
      headerName: "Speaker Name",
      flex: 1,
      minWidth: 180,
    },
    {
      field: "Qualification",
      headerName: "Qualification",
      flex: 1,
      minWidth: 180,
    },
    {
      field: "Edition",
      headerName: "Edition",
      flex: 1,
      minWidth: 180,
    },
    {
      field: "Event",
      headerName: "Assigned Event",
      flex: 1.5,
      minWidth: 250,
      sortable: false,
      renderCell: (params) => (
        <span className="text-xs font-medium text-slate-600">
          {params.row.Event?.EventTitle || "—"}
        </span>
      ),
    },
  ];

  return (
    <div className="space-y-5">

      {/* HEADER */}
      <Reveal>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-1 flex items-center gap-2 text-sm font-medium text-[#B7791F]">
              <Users size={17} />
              Speaker Management
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-[#14213e]">
              Speakers
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all DORiSA Consult speakers and profiles.
            </p>
          </div>

          <Button
            onClick={() => navigate("/speaker-profiles")}
            variant="contained"
            startIcon={<Plus size={18} />}
            sx={{
              textTransform: "none",
              bgcolor: "#14213e",
              "&:hover": { bgcolor: "#1e3157" },
            }}
          >
            Add Speaker
          </Button>
        </div>
      </Reveal>

      {/* SPEAKERS TABLE */}
      <Reveal delay={0.1}>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h3 className="text-sm font-bold text-[#14213e]">
                All Speakers
              </h3>

              <p className="mt-1 text-xs text-slate-500">
                {Speakers.length} speaker records
              </p>
            </div>
          </div>

          <div className="p-3">
            <DataTable
              rows={Speakers}
              columns={columns}
              loading={false}
              onRowClick={(params: any) => {
                setSelectedSpeakerId(params.row.id);
                setOpen(true);
              }}
            />
          </div>

          <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-3">
            <p className="text-xs text-slate-500">
              DORiSA Consult · Speaker Management
            </p>
          </div>

        </div>
      </Reveal>

      {/* RIGHT PANEL */}
      <SpeakerDetails
        key={Data?.id}
        open={isOpen}
        onClose={() => setOpen(false)}
        data={Data}
      />

    </div>
  );
}

export default SpeakersAndProfilesList;
