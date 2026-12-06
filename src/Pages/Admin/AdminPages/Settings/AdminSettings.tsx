import { Construction } from "lucide-react"
import { Reveal } from "../../../PagePrimitives"


export default function AdminSettings() {
  return (
    <main className="min-h-screen bg-[#F8FAFC] px-5 py-8 sm:px-8">
      <Reveal>
        <div className="mb-8">
          <p className="text-sm font-medium text-amber-600">
            ADMINISTRATION
          </p>

          <h1 className="mt-2 text-3xl font-semibold text-black">
            Settings
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your DORiSA Consult settings.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-gray-200 bg-white px-6 text-center">
          <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-600">
            <Construction size={30} />
          </div>

          <h2 className="text-xl font-semibold text-black">
            Page Under Construction
          </h2>

          <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
            We're working on this page. Settings will be available here soon.
          </p>
        </div>
      </Reveal>
    </main>
  )
}
