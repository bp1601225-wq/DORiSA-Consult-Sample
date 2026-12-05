import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import type { SubmitHandler } from 'react-hook-form'
import { useDropzone } from 'react-dropzone'
import {
  UserRound,
  Upload,
  ImagePlus,
  X,
  Plus,
} from 'lucide-react'

import type { SpeakerProfiles } from '../../../../../GlobalTypes'
import { Reveal } from '../../../PagePrimitives'
import { errorClass, inputClass, labelClass } from '../utils'

function AdminSpeakersAndProfiles() {
  const [image, setImage] = useState<File | null>(null)
  const [preview, setPreview] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SpeakerProfiles>({
    defaultValues: {
      speakerImageURL: '',
      speakerName: '',
      qualification: '',
      Biography: '',
    },
  })

  // Image upload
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

  // Submit speaker
  const submitSpeaker: SubmitHandler<SpeakerProfiles> = async (data) => {
    if (!image) return

    const formData = new FormData()

    formData.append('speakerImage', image)
    formData.append('speakerName', data.speakerName)
    formData.append('qualification', data.qualification)
    formData.append('Biography', data.Biography)

    console.log('Speaker FormData:', formData)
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
                      className="h-64 w-full object-cover object-top"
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
            <button
              type="submit"
              disabled={isSubmitting || !image}
              className="inline-flex items-center gap-3 rounded-lg bg-[#14213e] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-amber-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={16} />
              {isSubmitting ? 'Adding Speaker...' : 'Add Speaker'}
            </button>
          </div>
        </Reveal>

      </form>
    </div>
  )
}

export default AdminSpeakersAndProfiles