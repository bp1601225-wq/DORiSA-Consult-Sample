
import {
CalendarDays,
ExternalLink,
Link2,
Image as ImageIcon,
Plus,
Trash2,
Upload,
X,
TriangleAlert,
Loader2,
} from "lucide-react";

import RightPanel from "../../../../Components/RightPanel/RightPanel";
import {  Button } from "@mui/material";

import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import type { SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useDropzone } from "react-dropzone";

import type { EventType } from "../../../../../GlobalTypes";
import { useEventStore } from "../../../../Zustand/EventsZuts";




type EventDetailsProps = {
open: boolean;
onClose: () => void;
data: any;
};

const eventSchema = z.object({
imageURL: z.string(),
EventTitle: z.string().min(10, "Event title is required"),
date: z.string().min(1, "Event date is required"),
description: z.string().min(1, "Event description is required"),
Links: z.array(
z.object({
id: z.string().optional(),
LinkUrls: z.array(
  z.string().url("Enter a valid URL").or(z.literal(""))
),
})
),
});

function EventDetails({ open, onClose, data }: EventDetailsProps) {

const API_URL = import.meta.env.VITE_API_URL;

const [isFormOpen, setIsFormOpen] = useState(false);
const [openModal, setOpenModal] = useState<boolean>(false)


const [image, setImage] = useState<File | null>(null);
const [preview, setPreview] = useState("");

const { UpdateEvents, DeleteEvents } = useEventStore();

const [loading, setLoading] = useState<boolean>(false)

const links =
data?.Links?.flatMap((item: any) => item.LinkUrls || []) || [];

const {
register,
control,
handleSubmit,
reset,
formState: { errors, isSubmitting },
} = useForm<EventType>({
resolver: zodResolver(eventSchema),
defaultValues: {
EventTitle: data?.EventTitle || "",
date: data?.date || "",
description: data?.description || "",
imageURL: data?.imageURL || "",
Links: data?.Links?.length
  ? data.Links
  : [{ LinkUrls: [""] }],
},
});

const { fields, append, remove } = useFieldArray({
control,
name: "Links",
});

// Populate form whenever selected event changes
useEffect(() => {
if (!data) return;

reset({
EventTitle: data.EventTitle || "",
date: data.date || "",
description: data.description || "",
imageURL: data.imageURL || "",
Links: data.Links?.length
  ? data.Links
  : [{ LinkUrls: [""] }],
});

setImage(null);
setPreview("");
setIsFormOpen(false);
}, [data, reset]);

// Image upload
const { getRootProps, getInputProps, isDragActive } = useDropzone({
onDrop: (acceptedFiles) => {
const file = acceptedFiles[0];
if (!file) return;

if (preview) URL.revokeObjectURL(preview);

setImage(file);
setPreview(URL.createObjectURL(file));
},
accept: {
"image/jpeg": [".jpg", ".jpeg"],
"image/png": [".png"],
"image/webp": [".webp"],
},
maxFiles: 1,
maxSize: 5 * 1024 * 1024,
multiple: false,
});

const removeImage = () => {
if (preview) URL.revokeObjectURL(preview);

setImage(null);
setPreview("");
};

// Update event
const submitEvent: SubmitHandler<EventType> = async (formData) => {
const payload = new FormData();

payload.append("id", data.id);

if (image) {
payload.append("image", image);
}

payload.append("EventTitle", formData.EventTitle);
payload.append("date", formData.date);
payload.append("description", formData.description);

payload.append(
"Links",
JSON.stringify(
  formData.Links.filter((item) =>
    item.LinkUrls.some((url) => url.trim())
  )
)
);

for (const [key, value] of payload.entries()) {
console.log(
  key,
  value instanceof File ? value.name : value
);
}

const success = await UpdateEvents(payload);

if (success) {
setIsFormOpen(false);
}
};

return (
<RightPanel open={open} title="Event Overview" onClose={onClose}>
{data && (
  <div className="mx-auto max-w-4xl space-y-5">

    {/* Event Image */}
    <div className="overflow-hidden rounded-xl bg-slate-100">
      {data.imageURL ? (
        <img
          src={`${API_URL}/uploads/${data.imageURL}`}
          alt={data.EventTitle}
          className="h-80 w-full object-contain"
        />
      ) : (
        <div className="flex h-52 items-center justify-center">
          <ImageIcon size={35} className="text-slate-300" />
        </div>
      )}
    </div>

    {/* Event Introduction */}
    <div className="relative overflow-hidden rounded-xl bg-[#14213e] p-5 text-white">
      <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-amber-500/10 blur-2xl" />

      <div className="relative">
        <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
          <CalendarDays size={15} />
          Event Information
        </div>

        <h2 className="text-xl font-bold leading-snug sm:text-2xl">
          {data.EventTitle}
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {data.description || "No event description provided."}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-slate-300">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={14} className="text-amber-400" />
            {data.date
              ? new Date(data.date + "T00:00:00").toLocaleDateString("en-GB")
              : "Date unavailable"}
          </span>

          <span className="flex items-center gap-1.5">
            <Link2 size={14} className="text-amber-400" />
            {links.length} Event Link(s)
          </span>
        </div>

<div className="flex gap-3 flex-wrap">

        <div className="mt-4">
          <Button
            color="warning"
            onClick={() => setIsFormOpen((prev) => !prev)}
            variant="outlined"
            sx={{
              textTransform: "none",
              fontSize: 11,
            }}
          >
            {isFormOpen ? "Close Editor" : "Update Event Details"}
          </Button>
        </div>

        
        <div className="mt-4">
          <Button
            onClick={()=>setOpenModal(true)}
            variant="outlined"
            sx={{
              textTransform: "none",
              fontSize: 11,
              color:"red",
              border:"1px solid red"
            }}
          >
            Delete Event
          </Button>
        </div>

</div>

      </div>
    </div>

    {/* Update Event Form */}
    {isFormOpen && (
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5">
          <h3 className="text-sm font-bold text-[#14213e]">
            Update Event Details
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Edit the information associated with this event.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(submitEvent)}
          className="space-y-5"
        >
          {/* Image */}
          <div>
            <label className="mb-2 block text-xs font-bold text-[#14213e]">
              Event Cover Image
            </label>

            {preview || data.imageURL ? (
              <div className="relative overflow-hidden rounded-lg border border-slate-200">
                <img
                  src={
                    preview ||
                    `${API_URL}/uploads/${data.imageURL}`
                  }
                  alt="Event preview"
                  className="h-48 w-full object-cover"
                />

                {preview && (
                  <button
                    type="button"
                    onClick={removeImage}
                    className="absolute right-3 top-3 rounded-lg bg-[#14213e] p-2 text-white"
                  >
                    <X size={16} />
                  </button>
                )}

                {!preview && (
                  <div
                    {...getRootProps()}
                    className="absolute bottom-3 right-3"
                  >
                    <input {...getInputProps()} />
                    <button
                      type="button"
                      className="rounded-lg bg-[#14213e] px-3 py-2 text-xs font-semibold text-white"
                    >
                      Change Image
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div
                {...getRootProps()}
                className={`flex cursor-pointer flex-col items-center rounded-lg border border-dashed p-8 ${
                  isDragActive
                    ? "border-amber-500 bg-amber-50"
                    : "border-slate-300 bg-slate-50 hover:border-amber-500"
                }`}
              >
                <input {...getInputProps()} />

                <Upload size={22} className="mb-2 text-amber-600" />

                <span className="text-xs font-semibold text-slate-600">
                  Click or drag image here
                </span>

                <span className="mt-1 text-[10px] text-slate-400">
                  JPG, PNG or WEBP · Max 5MB
                </span>
              </div>
            )}
          </div>

          {/* Event Title */}
          <div>
            <label className="mb-2 block text-xs font-bold text-[#14213e]">
              Event Title
            </label>

            <input
              {...register("EventTitle")}
              className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-amber-500"
            />

            {errors.EventTitle && (
              <p className="mt-1 text-xs text-red-500">
                {errors.EventTitle.message}
              </p>
            )}
          </div>

          {/* Date */}
          <div>
            <label className="mb-2 block text-xs font-bold text-[#14213e]">
              Event Date
            </label>

            <input
              type="date"
              {...register("date")}
              className="w-full rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-amber-500"
            />

            {errors.date && (
              <p className="mt-1 text-xs text-red-500">
                {errors.date.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="mb-2 block text-xs font-bold text-[#14213e]">
              Event Description
            </label>

            <textarea
              rows={5}
              {...register("description")}
              className="w-full resize-y rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-amber-500"
            />

            {errors.description && (
              <p className="mt-1 text-xs text-red-500">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Event Links */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <label className="text-xs font-bold text-[#14213e]">
                Event Links
              </label>

              <button
                type="button"
                onClick={() => append({ LinkUrls: [""] })}
                className="flex items-center gap-1 text-xs font-bold text-amber-700"
              >
                <Plus size={14} />
                Add Link
              </button>
            </div>

            <div className="space-y-3">
              {fields.map((field, index) => (
                <div key={field.id}>
                  <div className="flex items-center gap-2">
                    <input
                      type="url"
                      placeholder="https://..."
                      {...register(`Links.${index}.LinkUrls.0`)}
                      className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-amber-500"
                    />

                    {fields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => remove(index)}
                        className="rounded-lg border border-red-100 p-3 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>

                  {errors.Links?.[index]?.LinkUrls?.[0] && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.Links[index]?.LinkUrls?.[0]?.message}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
            <Button
              variant="outlined"
              color="inherit"
              onClick={() => setIsFormOpen(false)}
              type="button"
            >
              Cancel
            </Button>

            <Button
              type="submit"
              variant="contained"
              color="warning"
              disabled={isSubmitting}
              sx={{ textTransform: "none" }}
            >
              {isSubmitting ? "Updating..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    )}

    {/* Event Links */}
    <div>
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-base font-bold text-[#14213e]">
            Event Links
          </h3>

          <p className="mt-0.5 text-xs text-slate-500">
            External links associated with this event
          </p>
        </div>

        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-[#B7791F]">
          {links.length} Links
        </span>
      </div>

      <div className="space-y-2.5">
        {links.length ? (
          links.map((url: string, index: number) => (
            <div
              key={`${url}-${index}`}
              className="flex items-center gap-3 rounded-lg bg-white p-4 shadow-sm ring-1 ring-slate-100"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-[#B7791F]">
                <Link2 size={17} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                  Event Link {index + 1}
                </p>

                <p className="mt-1 truncate text-xs font-medium text-slate-700">
                  {url}
                </p>
              </div>

              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className="rounded-md p-2 text-[#B7791F] transition hover:bg-amber-50"
                title="Open link"
              >
                <ExternalLink size={16} />
              </a>
            </div>
          ))
        ) : (
          <div className="rounded-lg bg-white px-4 py-8 text-center shadow-sm ring-1 ring-slate-100">
            <Link2 size={25} className="mx-auto text-slate-300" />

            <p className="mt-2 text-sm font-semibold text-slate-600">
              No event links available
            </p>
          </div>
        )}
      </div>
    </div>


{/* Show modal */}
{openModal && (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 transition-opacity duration-300">

        <div className="w-full max-w-md rounded-xl border border-gray-100 bg-white p-5 shadow-xl">

            <div className="flex items-start gap-3">
                <TriangleAlert size={22} className="mt-1 shrink-0 text-red-500" />

                <div>
                    <h3 className="font-semibold text-gray-900">
                        Confirm deletion
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                        Note, this will permanently delete{" "}
                        <span className="font-semibold text-blue-600">
                            {data.EventTitle}
                        </span>.
                        This action cannot be undone.
                    </p>
                </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">

                <button
                    type="button"
                    disabled={loading}
                    onClick={() => setOpenModal(false)}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                >
                    Cancel
                </button>

                <button
                    type="button"
                    disabled={loading}
                    onClick={async () => {
                        try {
                            setLoading(true)
                            await DeleteEvents(data.id)
                            setOpenModal(false)
                            onClose?.()
                        } catch (error) {
                            // Store handles errors
                        } finally {
                            setLoading(false)
                        }
                    }}
                    className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? (
                        <>
                            <Loader2 size={16} className="animate-spin" />
                            Deleting...
                        </>
                    ) : (
                        "Confirm"
                    )}
                </button>

            </div>
        </div>
    </div>
)}


</div>


)}
</RightPanel>

);
}

export default EventDetails;
