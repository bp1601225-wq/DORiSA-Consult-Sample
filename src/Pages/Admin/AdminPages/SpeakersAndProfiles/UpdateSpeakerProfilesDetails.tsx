import { Button } from "@mui/material";
import { useEffect } from "react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useEventStore } from "../../../../Zustand/EventsZuts";
import type { SpeakerProfileRecord } from "../../../../../GlobalTypes";
import { useSpeakerStore } from "../../../../Zustand/SpeakersZuts";

type SpeakerEditFormValues = {
  id: string;
  SpeakerName: string;
  Qualification: string;
  Biography: string;
  Edition:string,
  EventId: string;
};

type Props = {
  data: SpeakerProfileRecord;
};

export function UpdateSpeakerDetails({ data }: Props) {
  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    formState: { isSubmitting },
  } = useForm<SpeakerEditFormValues>({
    defaultValues: {
      id: data.id ?? "",
      SpeakerName: data.SpeakerName ?? "",
      Edition: data.Edition ?? "",
      Qualification: data.Qualification ?? "",
      Biography: data.Biography ?? "",
      EventId: data.EventId ?? data.Event?.id ?? "",
    },
  });

  const { Events, FetchEvents } = useEventStore();
  const {UpdateSpeaker} = useSpeakerStore()

  useEffect(() => {
    FetchEvents();
  }, [FetchEvents]);

  useEffect(() => {
    if (Events.length === 0) return;

    setValue("EventId", getValues("EventId"));
  }, [Events, getValues, setValue]);



  const onSubmit: SubmitHandler<SpeakerEditFormValues> = (values) => {
    // console.log("FORM VALUES:", values);
    UpdateSpeaker(values)
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-2xl space-y-4 text-white"
    >
      <input type="hidden" {...register("id")} />

      <div>
        <h3 className="text-lg font-semibold">Speaker Information</h3>
        <p className="text-sm text-slate-400">
          Update the speaker's details and profile information.
        </p>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Speaker Name
        </label>
        <input
          {...register("SpeakerName")}
          placeholder="Enter speaker's full name"
          className="w-full border border-white bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-slate-400 focus:border-white"
        />
      </div>


      <div>
        <label className="mb-1 block text-sm font-medium">
          Edition
        </label>
        <input
          {...register("Edition")}
          placeholder="Enter speaker's full name"
          className="w-full border border-white bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-slate-400 focus:border-white"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Qualification
        </label>
        <input
          {...register("Qualification")}
          placeholder="e.g. PhD in Business Administration"
          className="w-full border border-white bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-slate-400 focus:border-white"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Biography
        </label>
        <textarea
          rows={6}
          {...register("Biography")}
          placeholder="Write a short biography about the speaker..."
          className="w-full resize-none border border-white bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-slate-400 focus:border-white"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Assigned Event
        </label>

        <select
          {...register("EventId")}
          className="w-full border border-white bg-[#14213e] px-3 py-3 text-sm text-white outline-none focus:border-white"
        >
          <option value="" className="bg-[#14213e]">
            Select an event
          </option>

          {Events?.map((event: any) => (
            <option
              key={event.id}
              value={event.id}
              className="bg-[#14213e] text-white"
            >
              {event.EventTitle}
            </option>
          ))}
        </select>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        variant="contained"
        sx={{
          backgroundColor: "#fbbf24",
          color: "#14213e",
          textTransform: "none",
          fontWeight: 600,
          fontSize: "12px",
          borderRadius: "6px",
          padding: 0.7,
          minWidth: "unset",
          boxShadow: "none",
          "&:hover": {
            backgroundColor: "#f59e0b",
            boxShadow: "none",
          },
        }}
      >
        {isSubmitting ? "Saving ..." : "Save Changes"}
      </Button>
    </form>
  );
}