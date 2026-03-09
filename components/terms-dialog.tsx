"use client"

import { ReactNode } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"

interface TermsDialogProps {
  title: string
  triggerText: string
  children: ReactNode
}

export function TermsDialog({ title, triggerText, children }: TermsDialogProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="text-[#1a2e1a]/80 text-sm md:text-base uppercase tracking-wide hover:text-[#1a2e1a] transition-colors text-left w-fit">
          {triggerText}
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] w-[90vw] max-h-[85vh] bg-[#d4c5b0] border-[#1a2e1a]/20 p-6 rounded-lg flex flex-col overflow-hidden">
        <DialogHeader className="shrink-0 pb-4">
          <DialogTitle className="text-[#1a2e1a] text-xl font-semibold uppercase tracking-wider">
            {title}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="flex-grow pr-4 max-h-full">
          <div className="space-y-4 text-[#1a2e1a]/80 text-base leading-relaxed whitespace-pre-line">
            {children}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  )
}
