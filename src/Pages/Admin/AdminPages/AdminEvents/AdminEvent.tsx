
import { useState } from 'react'
import { useForm, useFieldArray } from 'react-hook-form'
import type { SubmitHandler } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useDropzone } from 'react-dropzone'
import type { EventType } from '../../../../../GlobalTypes'


import {
Plus,
Trash2,
CalendarDays,
ImagePlus,
Upload,
X,
Link as LinkIcon,
} from 'lucide-react'

import { Reveal } from '../../../PagePrimitives'
import { errorClass, inputClass, labelClass } from '../utils'
import { useEventStore } from '../../../../Zustand/EventsZuts'


// Validation
const eventSchema = z.object({
imageURL: z.string(),
date: z.string().min(1, 'Event date is required'),
EventTitle:z.string().min(10, `Event title is required`),
description: z.string().min(1, 'Event description is required'),
Links: z.array(
z.object({
LinkUrls: z.array(
z.string().url('Enter a valid URL').or(z.literal(''))
),
})
),
})

interface AdminEventsProps {
onSubmit?: (formData: FormData) => void | Promise<void>
}

export default function AdminEvents({ onSubmit }: AdminEventsProps) {
const [image, setImage] = useState<File | null>(null)
const [preview, setPreview] = useState('')

const {
register,
control,
handleSubmit,
formState: { errors, isSubmitting },
} = useForm<EventType>({
resolver: zodResolver(eventSchema),
defaultValues: {
imageURL: '',
date: '',
description: '',
Links: [{ LinkUrls: [''] }],
},
})

const { fields, append, remove } = useFieldArray({
control,
name: 'Links',
})


const {CreateEvents} = useEventStore()

// Image upload
const { getRootProps, getInputProps, isDragActive } = useDropzone({
onDrop: (acceptedFiles) => {
const file = acceptedFiles[0]
if (!file) return

setImage(file)
setPreview(URL.createObjectURL(file))
},

accept: {
'image/jpeg': ['.jpg', '.jpeg'],
'image/png': ['.png'],
'image/webp': ['.webp'],
},
maxFiles: 1,
maxSize: 5 * 1024 * 1024,
multiple: false,
})

const removeImage = () => {
if (preview) URL.revokeObjectURL(preview)
setImage(null)
setPreview('')
}


//  Submit Event
const submitEvent: SubmitHandler<EventType> = async (data) => {
  console.log('1. Form Data:', data)

  if (!image) {
    console.log('No image selected')
    return
  }

  const formData = new FormData()




  formData.append('image', image)
  formData.append("EventTitle", data.EventTitle);
  formData.append('date', data.date)
  formData.append('description', data.description)

  formData.append(
    'Links',
    JSON.stringify(
      data.Links.filter((item) =>
        item.LinkUrls.some((url) => url.trim())
      )
    )
  )


 await CreateEvents(formData);


}

return (
<div className="min-h-screen bg-[#f8f9fb] p-5 sm:p-8">
<div className="mx-auto max-w-4xl">

{/* Header */}
<Reveal delay={0.1}>
<div className="mb-8">
<div className="mb-2 flex items-center gap-2">
<span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
<span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700">
Website Management
</span>
</div>

<h1 className="text-2xl font-bold tracking-tight text-[#101B32]">
Add Event
</h1>

<p className="mt-2 text-sm text-slate-500">
Add an event and its relevant information to the website.
</p>
</div>
</Reveal>

<form onSubmit={handleSubmit(submitEvent)} className="space-y-6">

{/* Event Information */}
<Reveal delay={0.2}>
<div className="rounded-xl border border-slate-200 bg-white">

{/* <div className="border-b border-slate-100 px-6 py-5">
<h2 className="text-sm font-bold text-[#101B32]">
    Event Information
</h2>
<p className="mt-1 text-xs text-slate-500">
    Provide the basic details of your event.
</p>
</div> */}

<div className="grid gap-5 p-6 sm:grid-cols-2">

{/* Image Upload */}
<div className="sm:col-span-2">
    <label className={labelClass}>
    Event Cover Image <span className="text-red-500">*</span>
    </label>

    {preview ? (
    <div className="relative overflow-hidden rounded-lg border border-slate-200">
        <img
        src={preview}
        alt="Event preview"
        className="h-64 w-full object-cover"
        />

        <button
        type="button"
        onClick={removeImage}
        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#101B32] text-white hover:bg-red-600"
        >
        <X size={17} />
        </button>

        <div className="absolute inset-x-0 bottom-0 bg-[#101B32]/80 px-4 py-3">
        <p className="truncate text-xs font-medium text-white">
            {image?.name}
        </p>
        </div>
    </div>
    ) : (
    <div
        {...getRootProps()}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed px-5 py-12 transition ${
        isDragActive
            ? 'border-amber-600 bg-amber-50'
            : 'border-slate-300 bg-slate-50 hover:border-amber-600 hover:bg-amber-50/40'
        }`}
    >
        <input {...getInputProps()} />

        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white text-amber-700 shadow-sm">
        {isDragActive ? (
            <ImagePlus size={21} />
        ) : (
            <Upload size={21} />
        )}
        </div>

        <span className="text-sm font-semibold text-[#101B32]">
        {isDragActive
            ? 'Drop your image here'
            : 'Click to upload or drag and drop'}
        </span>

        <span className="mt-2 text-xs text-slate-400">
        PNG, JPG or WEBP (Max. 5MB)
        </span>
    </div>
    )}

    {!image && (
    <p className={errorClass}>Event image is required.</p>
    )}
</div>



{/* Event title */}
<div className="sm:col-span-2">
    <label className={labelClass}>
    Event Title <span className="text-red-500">*</span>
    </label>

    <div className="relative">
   
    <input
        {...register('EventTitle')}
        className={`${inputClass} pl-10`}
    />
    </div>

    {errors.date && (
    <p className={errorClass}>{errors.date.message}</p>
    )}
</div>



{/* Date */}
<div className="sm:col-span-2">
    <label className={labelClass}>
    Event Date <span className="text-red-500">*</span>
    </label>

    <div className="relative">
    <CalendarDays
        size={16}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
    />
    <input
        type="date"
        {...register('date')}
        className={`${inputClass} pl-10`}
    />
    </div>

    {errors.date && (
    <p className={errorClass}>{errors.date.message}</p>
    )}
</div>

{/* Description */}
<div className="sm:col-span-2">
    <label className={labelClass}>
    Event Description <span className="text-red-500">*</span>
    </label>

    <textarea
    rows={5}
    placeholder="Provide details about this event..."
    {...register('description')}
    className={`${inputClass} resize-y leading-6`}
    />

    {errors.description && (
    <p className={errorClass}>
        {errors.description.message}
    </p>
    )}
</div>
</div>
</div>
</Reveal>

{/* Event Links */}
<Reveal delay={0.3}>
<div className="rounded-xl border border-slate-200 bg-white">

<div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
<div>
    <h2 className="text-sm font-bold text-[#101B32]">
    Event Links
    </h2>
    <p className="mt-1 text-xs text-slate-500">
    Registration, meeting and event resource links.
    </p>
</div>

<button
    type="button"
    onClick={() => append({ LinkUrls: [''] })}
    className="inline-flex items-center gap-2 rounded-lg border border-amber-600 px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-amber-700 transition hover:bg-amber-50"
>
    <Plus size={14} />
    Add Link
</button>
</div>

<div className="space-y-4 p-6">
{fields.map((field, index) => (
    <div key={field.id}>
    <div className="flex items-center gap-3">
        <div className="relative flex-1">
        <LinkIcon
            size={15}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />

        <input
            type="url"
            placeholder="https://..."
            {...register(`Links.${index}.LinkUrls.0`)}
            className={`${inputClass} pl-10`}
        />
        </div>

        {fields.length > 1 && (
        <button
            type="button"
            onClick={() => remove(index)}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-red-100 text-red-500 transition hover:bg-red-50"
        >
            <Trash2 size={16} />
        </button>
        )}
    </div>

    {errors.Links?.[index]?.LinkUrls?.[0] && (
        <p className={errorClass}>
        {errors.Links[index]?.LinkUrls?.[0]?.message}
        </p>
    )}
    </div>
))}
</div>
</div>
</Reveal>

{/* Submit */}
<Reveal delay={0.4}>
<div className="flex justify-end border-t border-slate-200 pt-5">
<button
type="submit"
disabled={isSubmitting || !image}
className="inline-flex items-center gap-3 rounded-lg bg-[#101B32] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
>
<Plus size={16} />
{isSubmitting ? 'Adding Event...' : 'Add Event'}
</button>
</div>
</Reveal>

</form>
</div>
</div>
)
}
