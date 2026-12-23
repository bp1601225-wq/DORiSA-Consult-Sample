
import {
  UserRound,
  GraduationCap,
  CalendarDays,
  Image as ImageIcon,
  BookOpen,
  EditIcon,
} from "lucide-react";

import RightPanel from "../../../../Components/RightPanel/RightPanel";
import { Button, } from "@mui/material";
import { useState } from "react";
import { UpdateSpeakerDetails } from "./UpdateSpeakerProfilesDetails";

type SpeakerDetailsProps = {
  open: boolean;
  onClose: () => void;
  data: any;
};

function SpeakerDetails({ open, onClose, data }: SpeakerDetailsProps) {

  const [showUpdateForm, setShowUpdateForm] = useState<boolean>(false)







  const API_URL = import.meta.env.VITE_API_URL

  return (
    <RightPanel
      open={open}
      title="Speaker Overview"
      onClose={onClose}
    >
      {data && (
        <div className="mx-auto max-w-4xl space-y-5">

          {/* Speaker Image */}
          <div className="overflow-hidden rounded-xl bg-slate-100">
            {data.SpeakerImageURL ? (
              <img
                src={`${API_URL}/uploads/${data.SpeakerImageURL}`}
                alt={data.SpeakerName}
                className="h-80 w-full object-contain"
              />
            ) : (
              <div className="flex h-52 items-center justify-center">
                <ImageIcon size={35} className="text-slate-300" />
              </div>
            )}
          </div>


          {/* Speaker Information */}
          <div className="relative overflow-hidden rounded-xl bg-[#14213e] p-5 text-white">
            <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-amber-500/10 blur-2xl" />

            <div className="relative">

              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
                <UserRound size={15} />
                Speaker Information
              </div>

              <h2 className="text-xl font-bold leading-snug sm:text-2xl">
                {data.SpeakerName}
              </h2>

              <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                <GraduationCap size={16} className="text-amber-400" />
                {data.Qualification || "Qualification unavailable"}
              </p>


         
              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-300">
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={14} className="text-amber-400" />
                  {data.Edition || "Edition unavailable"}
                </span>
              </div>

<hr className="border  border-amber-300 mt-4"/>

<div className="inline-flex flex-col items-start gap-2">
  <p className="text-sm text-white">
    You can update the speaker's name if you made a mistake.
  </p>

  <Button
  onClick={()=>setShowUpdateForm(prev => !prev)}
    variant="outlined"
    size="small"
    startIcon={<EditIcon />}
    sx={{
      color: "#d69e03",
      borderColor: "#d69e03",
      textTransform: "none",
      fontSize: "12px",
      fontWeight: 600,
      borderRadius: "6px",
      px: 1.2,
      py: 0.5,
      minWidth: "unset",
      "&:hover": {
        borderColor: "#fff",
        backgroundColor: "rgba(255,255,255,0.1)",
      },
    }}
  >
   Edit Speaker Details
  </Button>


  
</div>

<hr className="mt-3"/>

{showUpdateForm && <>
<UpdateSpeakerDetails data = {data} 
key={data.id}
/>
</>}
            </div>
          </div>

          {/* Biography */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <BookOpen size={17} className="text-[#a87932]" />
              <h3 className="text-base font-bold text-[#14213e]">
                Speaker Biography
              </h3>
            </div>

            

            <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <p className="whitespace-pre-line text-sm leading-7 text-slate-600">
                {data.Biography || "No biography provided."}
              </p>
            </div>
          </div>

          {/* Assigned Event */}
          <div>
            <div className="mb-3 flex items-center gap-2">
              <CalendarDays size={17} className="text-[#a87932]" />
              <h3 className="text-base font-bold text-[#14213e]">
                Assigned Event
              </h3>
            </div>

            <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
              <h4 className="text-sm font-bold leading-relaxed text-[#14213e]">
                {data.Event?.EventTitle || "No event assigned"}
              </h4>

              <p className="mt-2 text-sm leading-6 text-slate-500">
                {data.Event?.description || "No event description available."}
              </p>
            </div>
          </div>

        </div>
      )}
    </RightPanel>
  );
}

export default SpeakerDetails;
