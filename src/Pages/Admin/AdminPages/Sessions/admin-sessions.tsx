
import { useForm, useFieldArray } from 'react-hook-form'
import {
Plus,
Trash2,
Save,
CalendarDays,
Layers3,
FileText,
Zap,
CalendarHeart,
} from 'lucide-react'

import { Button } from '@mui/material'
import { Reveal } from '../../../PagePrimitives'
import { errorClass, inputClass, labelClass } from '../utils'
import { type SessionType } from "../../../../../GlobalTypes"
import { useSessionStore } from '../../../../Zustand/SessionZuts'



function AdminSessions() {



const {CreateSessions} = useSessionStore()


    const {
register,
control,
handleSubmit,
formState: { errors, isSubmitting },
} = useForm<SessionType>({
defaultValues: {
title: '',
description: '',
YoutubeLink: '',
details: [
{
ProgrameName: '',
Edition: '',
PoweredBy: '',
},
],
},
})


// Dynamic programme entries
const { fields, append, remove } = useFieldArray({
control,
name: 'details',
keyName: 'fieldId',
})

// Form submission
const onSubmit = async (data: SessionType) => {
const payload: SessionType = {
...data,
details: data.details.map((item) => ({
...item,
})),
}

console.log('Session Data:', payload)

await CreateSessions(payload)

// Connect your API submission here
}

return (
<div className="min-h-screen bg-[#f8f9fc] px-5 py-8 sm:px-8">

<div className="mx-auto max-w-5xl space-y-7">

{/* =====================================
PAGE HEADER
===================================== */}
<Reveal delay={0.1}>
<div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
<div>
<div className="mb-2 flex items-center gap-2">
<span className="h-1.5 w-1.5 rounded-full bg-[#d69b38]" />
<p className="text-[10px] font-bold uppercase tracking-[0.18em] text-amber-600">
Content Management
</p>
</div>

<h1 className="text-2xl font-bold tracking-tight text-[#14213e]">
Sessions
</h1>

<p className="mt-1 text-sm text-slate-500">
Create and manage your programmes and session editions.
</p>
</div>

<div className="flex items-center gap-2 rounded-lg border border-amber-600 bg-white px-4 py-2.5">
<CalendarDays size={16} className="text-[#d69b38]" />
<span className="text-xs font-semibold text-[#14213e]">
Session Management
</span>
</div>
</div>
</Reveal>

{/* =====================================
SESSION FORM
===================================== */}
<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

{/* BASIC INFORMATION */}
<Reveal delay={0.2}>
<section className="overflow-hidden rounded-xl  bg-white shadow-sm border-l-3 border-blue-500 border-r-3 ">

<div className="flex items-center gap-3 border-b border-slate-100 px-6 py-5">
<div className="flex h-9 w-9 items-center ">
<FileText size={17} />
</div>

<div>
<h2 className="text-sm font-bold text-[#14213e]">
    Basic Information
</h2>
<p className="mt-0.5 text-[11px] text-slate-400">
    General details about this session.
</p>
</div>
</div>

<div className="grid gap-5 p-6">

{/* YOUTUBE LINK */}
<div>
<label className={labelClass}>
    YouTube Link <span className="text-red-500">*</span>
</label>

<input
    type="url"
    placeholder="Paste YouTube video link here"
    {...register('YoutubeLink', {
        required: 'Please paste a YouTube link',
        pattern: {
            value: /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+$/,
            message: 'Please enter a valid YouTube link',
        },
    })}
    className={inputClass}
/>

{errors.YoutubeLink && (
    <p className={errorClass}>{errors.YoutubeLink.message}</p>
)}
</div>


<div>
<label className={labelClass}>
    Session Title <span className="text-red-500">*</span>
</label>

<input
    type="text"
    placeholder="e.g. Business Advocacy Forum"
    {...register('title', {
        required: 'Session title is required',
    })}
    className={inputClass}
/>

{errors.title && (
    <p className={errorClass}>{errors.title.message}</p>
)}
</div>

{/* DESCRIPTION */}
<div>
<label className="mb-2 block text-xs font-semibold text-slate-700">
    Description <span className="text-red-500">*</span>
</label>

<textarea
    rows={4}
    placeholder="Provide a brief description of this session..."
    {...register('description', {
        required: 'Description is required',
    })}
    className="w-full resize-y rounded-lg border border-gray-400 bg-white px-4 py-3 text-sm text-[#14213e] outline-none transition placeholder:text-slate-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/10"
/>

{errors.description && (
    <p className="mt-1.5 text-xs text-red-500">
        {errors.description.message}
    </p>
)}
</div>

</div>

</section>
</Reveal>

{/* =====================================
PROGRAMME DETAILS
===================================== */}
<Reveal delay={0.3}>
<section className="overflow-hidden rounded-xl border-l-3 border-blue-500 bg-white shadow-sm ">

<div className="flex flex-col justify-between gap-4 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center">

<div className="flex items-center gap-3">
<div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#14213e] text-[#d69b38]">
    <Layers3 size={17} />
</div>

<div>
    <h2 className="text-sm font-bold text-[#14213e]">
        Programme Details
    </h2>
    <p className="mt-0.5 text-[11px] text-slate-400">
        Add the programmes and their respective editions.
    </p>
</div>
</div>

<span className="w-fit rounded-full bg-[#d69b38]/10 px-3 py-1.5 text-[10px] font-bold text-[#a66e16]">
{fields.length} {fields.length === 1 ? 'Entry' : 'Entries'}
</span>
</div>

<div className="space-y-4 p-6">

{/* REPEATABLE PROGRAMME FIELDS */}
{fields.map((field, index) => (
<div
    key={field.fieldId}
    className="rounded-xl border border-slate-200 bg-[#fafbfc] p-5"
>

    {/* ENTRY HEADER */}
    <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#14213e] text-[10px] font-bold text-[#d69b38]">
                {String(index + 1).padStart(2, '0')}
            </span>

            <h3 className="text-xs font-bold text-[#14213e]">
                Programme Entry
            </h3>
        </div>

        {/* REMOVE ENTRY */}
        <button
            type="button"
            onClick={() => remove(index)}
            className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[11px] font-semibold text-red-500 transition hover:bg-red-50"
        >
            <Trash2 size={14} />
            Remove
        </button>
    </div>




    <div className="grid gap-5 sm:grid-cols-2">

        {/* PROGRAMME NAME */}
        <div className="sm:col-span-2">
            <label className={labelClass}>
                Programme Name <span className="text-red-500">*</span>
            </label>

            <input
                type="text"
                placeholder="e.g. Business Advocacy Forum"
                {...register(`details.${index}.ProgrameName`, {
                    required: 'Programme name is required',
                })}
                className={inputClass}
            />

            {errors.details?.[index]?.ProgrameName && (
                <p className={errorClass}>
                    {errors.details[index].ProgrameName.message}
                </p>
            )}
        </div>

        {/* EDITION */}
        <div>
            <label className={labelClass}>
                Edition <span className="text-red-500">*</span>
            </label>

            <input
                type="text"
                placeholder="e.g. 5th Edition"
                {...register(`details.${index}.Edition`, {
                    required: 'Edition is required',
                })}
                className={inputClass}
            />

            {errors.details?.[index]?.Edition && (
                <p className={errorClass}>
                    {errors.details[index].Edition.message}
                </p>
            )}
        </div>

        {/* POWERED BY */}
        <div>
            <label className={labelClass}>
                Powered By <span className="text-red-500">*</span>
            </label>

            <div className="relative">
                <Zap
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-600"
                />

                <input
                    type="text"
                    placeholder="e.g. DORiSA Consult"
                    {...register(`details.${index}.PoweredBy`, {
                        required: 'Powered by is required',
                    })}
                    className={`${inputClass} pl-10`}
                />
            </div>

            {errors.details?.[index]?.PoweredBy && (
                <p className={errorClass}>
                    {errors.details[index].PoweredBy.message}
                </p>
            )}
        </div>

        

    </div>

      <div className='mt-4'>
            <label className={labelClass}>
                Date <span className="text-red-500">*</span>
            </label>

            <div className="relative">
                <CalendarHeart
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-amber-600"
                />

                <input
                    type="date"
                    placeholder="e.g. DORiSA Consult"
                    {...register(`details.${index}.Date`, {
                        required: 'Provide a date for this session',
                    })}
                    className={`${inputClass} pl-10`}
                />
            </div>

            {errors.details?.[index]?.Date && (
                <p className={errorClass}>
                    {errors.details[index].Date.message}
                </p>
            )}
        </div>

</div>
))}

{/* ADD ANOTHER PROGRAMME */}
<button
type="button"
onClick={() =>
    append({
        ProgrameName: '',
        Edition: '',
        PoweredBy: '',
        Date: '',
    })
}
className="flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-[#d69b38]/50 bg-[#d69b38]/[0.04] px-4 py-3.5 text-xs font-bold text-[#a66e16] transition hover:border-[#d69b38] hover:bg-[#d69b38]/10"
>
<Plus size={16} />
Add Another Programme
</button>

</div>
</section>
</Reveal>

{/* =====================================
FORM ACTIONS
===================================== */}
<Reveal delay={0.4}>
<div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">

<button
type="button"
onClick={() => window.history.back()}
className="rounded-lg border border-slate-200 bg-white px-6 py-3 text-xs font-semibold text-slate-600 transition hover:bg-slate-50"
>
Cancel
</button>
<Button
type="submit"
variant="contained"
disabled={isSubmitting}
startIcon={<Save size={16} />}
sx={{
bgcolor: '#14213e',
color: '#fff',
px: 3.5,
py: 1.4,
borderRadius: '8px',
fontSize: '12px',
fontWeight: 700,
textTransform: 'none',
boxShadow: 'none',
'&:hover': {
    bgcolor: '#1c2d50',
    boxShadow: 'none',
},
'&:disabled': {
    opacity: 0.6,
    color: '#fff',
},
'& .MuiButton-startIcon': {
    color: '#d97706',
},
}}
>
{isSubmitting ? 'Saving...' : 'Save Session'}
</Button>

</div>
</Reveal>

</form>
</div>
</div>
)
}

export default AdminSessions
