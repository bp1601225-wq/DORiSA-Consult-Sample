
import { AnimatePresence, motion } from "framer-motion"
import { X } from "lucide-react"
import type { ReactNode } from "react"

interface ModalProps {
open: boolean
onClose: () => void
title?: string
children: ReactNode
}

function Modal({
open,
onClose,
title,
children
}: ModalProps) {

return (
<AnimatePresence>
{open && (
<motion.div
className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
onClick={onClose}
>
<motion.div
initial={{ opacity: 0, scale: 0.9, y: 25 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
exit={{ opacity: 0, scale: 0.9, y: 25 }}
transition={{ duration: 0.25, ease: "easeOut" }}
onClick={(e) => e.stopPropagation()}
className="relative w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-2xl"
>
<div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
{title && (
    <h2 className="text-sm font-semibold text-slate-900">
        {title}
    </h2>
)}

<button
    onClick={onClose}
    className="ml-auto rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
>
    <X size={20} />
</button>
</div>

{children}
</motion.div>
</motion.div>
)}
</AnimatePresence>
)
}

export default Modal
