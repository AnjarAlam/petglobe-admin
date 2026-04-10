"use client"

import { ReactNode } from "react"

interface ModalHeaderProps {
  title: string
  description?: string
}

export function ModalHeader({ title, description }: ModalHeaderProps) {
  return (
    <div className="mb-4">
      <h2 className="text-xl font-bold">{title}</h2>
      {description && <p className="text-sm text-muted-foreground">{description}</p>}
    </div>
  )
}
