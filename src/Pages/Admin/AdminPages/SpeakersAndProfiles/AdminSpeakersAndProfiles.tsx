
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import type { SubmitHandler } from 'react-hook-form'
import { useDropzone } from 'react-dropzone'
import Select from 'react-select'
import {
  UserRound,
  Upload,
  ImagePlus,
  X,
  Plus,
  CalendarDays,
} from 'lucide-react'

import type { SpeakerProfiles } from '../../../../../GlobalTypes'
import { Reveal } from '../../../PagePrimitives'
import { errorClass, inputClass, labelClass } from '../utils'
import { useEventStore } from '../../../../Zustand/EventsZuts'
import { Button } from '@mui/material'
import { useSpeakerStore } from '../../../../Zustand/SpeakersZuts'

type SpeakerFormValues = SpeakerProfiles & {
  Edition: string
}

type EventOption = {
  value: string
  label: string
}


function AdminSpeakersAndProfiles() {

const {Events, FetchEvents} = useEventStore()

  const [image, setImage] = useState<File | null>(null)
  const [preview, setPreview] = useState('')
  const [events, setEvents] = useState<EventOption[]>([])
  const [loadingEvents, setLoadingEvents] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<EventOption | null>(null)

const {CreateSpeaker} = useSpeakerStore()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SpeakerFormValues>({
    defaultValues: {
      speakerImageURL: '',
      speakerName: '',
      qualification: '',
      Biography: '',
      Edition: '',
    },
  })

  // FETCH EVENTS
  useEffect(() => {

    FetchEvents()
  }, [])


const eventOptions = Events.map((event) => ({
  value: event.id?.toString() ?? '',
  label: event.EventTitle,
}))


  // IMAGE UPLOAD
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop: (acceptedFiles) => {
      const file = acceptedFiles[0]
      if (!file) return

      setImage(file)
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

  // IMAGE PREVIEW
  useEffect(() => {
    if (!image) {
      setPreview('')
      return
    }

    const imageUrl = URL.createObjectURL(image)
    setPreview(imageUrl)

    return () => URL.revokeObjectURL(imageUrl)
  }, [image])

  const removeImage = () => {
    setImage(null)
  }

  // SUBMIT SPEAKER
  const submitSpeaker: SubmitHandler<SpeakerFormValues> = async (data) => {
    if (!image || !selectedEvent) return

const formData = new FormData()

formData.append('image', image)
formData.append('EventId', selectedEvent.value)
formData.append('Edition', data.Edition)
formData.append('SpeakerName', data.speakerName)
formData.append('Qualification', data.qualification)
formData.append('Biography', data.Biography)

console.log(`form data is`, formData)

await CreateSpeaker(formData)


  }

  return (
    <div className="w-full space-y-6">

      {/* HEADER */}
      <Reveal delay={0.1}>
        <div>
          <div className="mb-2 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-700">
              Website Management
            </span>
          </div>

          <h1 className="text-xl font-bold text-[#14213e]">
            Speakers and Profiles
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Add and manage speaker profiles displayed on your website.
          </p>
        </div>
      </Reveal>

      <form onSubmit={handleSubmit(submitSpeaker)} className="space-y-5">

        {/* EVENT AND EDITION */}
        <Reveal delay={0.15}>
          <div className="rounded-xl border border-amber-200 bg-white p-5">

            <div className="mb-5 flex items-center gap-2">
              <CalendarDays size={17} className="text-amber-600" />
              <h2 className="text-sm font-bold text-amber-600">
                Event Assignment
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              {/* SELECT EVENT */}
              <div>
                <label className={labelClass}>
                  Select Event <span className="text-red-500">*</span>
                </label>

               <Select
  options={eventOptions}
  value={selectedEvent}
  onChange={setSelectedEvent}
  placeholder="Select event..."
  isClearable
  isSearchable
/>

                {!selectedEvent && (
                  <p className={errorClass}>
                    Please select an event.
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
                  placeholder="e.g. 5th Business Advocacy Forum"
                  {...register('Edition', {
                    required: 'Edition is required',
                  })}
                  className={inputClass}
                />

                {errors.Edition && (
                  <p className={errorClass}>
                    {errors.Edition.message}
                  </p>
                )}
              </div>

            </div>
          </div>
        </Reveal>

        {/* SPEAKER INFORMATION */}
        <Reveal delay={0.2}>
          <div className="rounded-xl border border-slate-200 bg-white">

            <div className="border-b border-slate-100 px-6 py-5">
              <div className="flex items-center gap-2">
                <UserRound size={17} className="text-[#a87932]" />
                <h2 className="text-sm font-bold text-[#14213e]">
                  Speaker Information
                </h2>
              </div>

              <p className="mt-1 text-xs text-slate-500">
                Provide the speaker's details and profile image.
              </p>
            </div>

            <div className="grid gap-5 p-6 sm:grid-cols-2">

              {/* SPEAKER IMAGE */}
              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Speaker Image <span className="text-red-500">*</span>
                </label>

                {preview ? (
                  <div className="relative overflow-hidden rounded-lg border border-slate-200">
                    <img
                      src={preview}
                      alt="Speaker preview"
                      className="h-64 w-full object-contain bg-slate-50"
                    />

                    <button
                      type="button"
                      onClick={removeImage}
                      className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#14213e] text-white transition hover:bg-red-600"
                    >
                      <X size={17} />
                    </button>

                    <div className="absolute inset-x-0 bottom-0 bg-[#14213e]/80 px-4 py-3">
                      <p className="truncate text-xs font-medium text-white">
                        {image?.name}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div
                    {...getRootProps()}
                    className={`flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed px-5 py-12 text-center transition ${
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

                    <span className="text-sm font-semibold text-[#14213e]">
                      {isDragActive
                        ? 'Drop speaker image here'
                        : 'Click to upload or drag and drop'}
                    </span>

                    <span className="mt-2 text-xs text-slate-400">
                      PNG, JPG or WEBP (Max. 5MB)
                    </span>
                  </div>
                )}

                {!image && (
                  <p className={errorClass}>
                    Speaker image is required.
                  </p>
                )}
              </div>

              {/* SPEAKER NAME */}
              <div>
                <label className={labelClass}>
                  Speaker Name <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  placeholder="Enter speaker's full name"
                  {...register('speakerName', {
                    required: 'Speaker name is required',
                  })}
                  className={inputClass}
                />

                {errors.speakerName && (
                  <p className={errorClass}>
                    {errors.speakerName.message}
                  </p>
                )}
              </div>

              {/* QUALIFICATION */}
              <div>
                <label className={labelClass}>
                  Qualification <span className="text-red-500">*</span>
                </label>

                <input
                  type="text"
                  placeholder="e.g. PhD, MBA, MSc"
                  {...register('qualification', {
                    required: 'Qualification is required',
                  })}
                  className={inputClass}
                />

                {errors.qualification && (
                  <p className={errorClass}>
                    {errors.qualification.message}
                  </p>
                )}
              </div>

              {/* BIOGRAPHY */}
              <div className="sm:col-span-2">
                <label className={labelClass}>
                  Biography <span className="text-red-500">*</span>
                </label>

                <textarea
                  rows={6}
                  placeholder="Write a short biography about the speaker..."
                  {...register('Biography', {
                    required: 'Speaker biography is required',
                  })}
                  className={`${inputClass} resize-y leading-6`}
                />

                {errors.Biography && (
                  <p className={errorClass}>
                    {errors.Biography.message}
                  </p>
                )}
              </div>

            </div>
          </div>
        </Reveal>

        {/* SUBMIT */}
        <Reveal delay={0.3}>
          <div className="flex justify-end border-t border-slate-200 pt-5">

<Button
  type="submit"
  variant="outlined"
  disabled={isSubmitting || !image || !selectedEvent}
  startIcon={<Plus size={16} />}
  sx={{
 textTransform: 'none',
    '&:disabled': {
      bgcolor: 'black',
      opacity: 0.5,
      color: '#fff',
    },
  }}
>
  {isSubmitting ? 'Adding Speaker...' : 'Add Speaker'}
</Button>
          </div>
        </Reveal>

      </form>
    </div>
  )
}

export default AdminSpeakersAndProfiles
