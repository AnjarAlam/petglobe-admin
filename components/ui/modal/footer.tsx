"use client"

import { ReactNode } from "react"

interface ModalFooterProps {
  children: ReactNode
}

export function ModalFooter({ children }: ModalFooterProps) {
  return <div className="mt-4 flex justify-end gap-2">{children}</div>
}
