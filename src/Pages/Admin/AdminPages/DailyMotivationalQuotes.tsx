import { Button } from '@mui/material'
import {
  Plus,
  Quote,
  Sparkles,
  X,
  UploadCloud,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Reveal } from '../../PagePrimitives'

const DailyQuotes = () => {
  const [images, setImages] = useState<File[]>([])
  const [previews, setPreviews] = useState<string[]>([])

  const { getInputProps, getRootProps, isDragActive } = useDropzone({
    accept: {
      'image/jpeg': ['.jpg', '.jpeg'],
      'image/png': ['.png'],
      'image/webp': ['.webp'],
    },
    onDrop: (acceptedFiles) => {
      setImages((previous) => [...previous, ...acceptedFiles])
    },
    multiple: true,
  })

  useEffect(() => {
    const urls = images.map((file) => URL.createObjectURL(file))

    setPreviews(urls)

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [images])

  const removeImage = (indexToRemove: number) => {
    setImages((previous) =>
      previous.filter((_, index) => index !== indexToRemove),
    )
  }

  return (
    <div className="w-full space-y-4">

      {/* HEADER */}
      <Reveal delay={0.1}>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-xl font-bold text-[#14213e]">
              Daily Quotes
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage motivational quotes displayed on your website.
            </p>
          </div>

          <Button
            variant="contained"
            startIcon={<Plus size={17} />}
            sx={{
              bgcolor: '#14213e',
              textTransform: 'none',
              fontWeight: 600,
              borderRadius: '8px',
              px: 2.5,
              py: 1,
              boxShadow: 'none',
              '&:hover': { bgcolor: '#24395f', boxShadow: 'none' },
            }}
          >
            Add Quote
          </Button>
        </div>
      </Reveal>

      {/* PREVIEW */}
      <Reveal delay={0.2}>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles size={16} className="text-[#a87932]" />
            <h2 className="text-sm font-bold text-[#14213e]">
              Quote Preview
            </h2>
          </div>

          <div className="relative overflow-hidden rounded-lg bg-[#14213e] p-6 sm:p-8">
            <Quote size={30} className="mb-5 text-amber-500" />

            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-amber-500">
              DORiSA Consult
            </p>

            <blockquote className="relative max-w-3xl text-xl font-semibold leading-relaxed text-white sm:text-2xl">
              “The plans of the diligent lead surely to abundance.”
            </blockquote>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300">
              Lasting success is built through careful planning, consistent
              effort, and wise decisions.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <span className="h-px w-8 bg-[#c49a55]" />
              <p className="text-sm font-semibold tracking-wide text-amber-500">
                Proverbs 21:5
              </p>
            </div>

            <Quote
              size={110}
              className="pointer-events-none absolute -bottom-6 -right-3 rotate-180 text-white/[0.04]"
            />
          </div>
        </div>
      </Reveal>

      {/* UPLOADED QUOTES */}
      <Reveal delay={0.3}>
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div>
              <h2 className="text-sm font-bold text-[#14213e]">
                Uploaded Quotes
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Your motivational quote collection
              </p>
            </div>

            <span className="rounded-md bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
              {images.length} Images
            </span>
          </div>

          {/* DROPZONE */}
          <div
            {...getRootProps()}
            className={`mx-5 my-5 flex cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-5 py-10 text-center transition ${
              isDragActive
                ? 'border-[#a87932] bg-[#f8f4ec]'
                : 'border-slate-200 hover:border-[#a87932] hover:bg-slate-50'
            }`}
          >
            <input {...getInputProps()} />

            <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#f8f4ec] text-amber-600">
              <UploadCloud size={21} />
            </div>

            <h3 className="text-sm font-semibold text-[#14213e]">
              {isDragActive
                ? 'Drop your images here'
                : 'Drag and drop quote images here'}
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Or click to browse your files
            </p>

            <p className="mt-2 text-[11px] text-slate-400">
              JPG, PNG or WEBP · Multiple images allowed
            </p>
          </div>

          {/* IMAGE PREVIEWS */}
          {images.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 px-5 pb-5 sm:grid-cols-3 lg:grid-cols-4">
              {images.map((file, index) => (
                <div
                  key={`${file.name}-${index}`}
                  className="group relative overflow-hidden rounded-lg border border-slate-200"
                >
                  <img
                    src={previews[index]}
                    alt={file.name}
                    className="aspect-[4/3] w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      removeImage(index)
                    }}
                    className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white text-red-500 shadow transition hover:bg-red-50"
                  >
                    <X size={15} />
                  </button>

                  <div className="truncate px-2 py-2 text-xs text-slate-600">
                    {file.name}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="px-5 pb-6 text-center">
              <p className="text-xs text-slate-400">
                No quote images selected yet.
              </p>
            </div>
          )}
        </div>
      </Reveal>

    </div>
  )
}

export default DailyQuotes