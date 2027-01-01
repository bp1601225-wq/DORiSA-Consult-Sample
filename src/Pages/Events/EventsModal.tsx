
import { X } from "lucide-react"
import { motion } from "framer-motion"

function DisplayEventModalOnClick({
    imageURL,
    onClose
}: any) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80"
        >
            <button
                onClick={onClose}
                className="absolute right-6 top-6 z-20 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
            >
                <X size={22} />
            </button>

            <div className="flex h-full items-center justify-center p-5">

                {/* Event Image */}
                <img
                    src={imageURL}
                    alt="Event"
                    className="max-h-[90vh] max-w-full object-contain"
                />

                {/* Future text content goes here */}

            </div>
        </motion.div>
    )
}

export default DisplayEventModalOnClick
