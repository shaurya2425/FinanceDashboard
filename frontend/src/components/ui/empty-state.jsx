import * as React from "react"
import { cn } from "@/utils/cn"

function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-bg-surface/50 p-8 text-center animate-in fade-in-50">
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-accent-primary-subtle mb-4">
        {Icon && <Icon className="h-10 w-10 text-accent-primary" />}
      </div>
      <h3 className="mt-4 text-lg font-semibold text-text-primary">{title}</h3>
      <p className="mt-2 text-sm text-text-secondary max-w-sm mb-6">{description}</p>
      {action && <div>{action}</div>}
    </div>
  )
}

export { EmptyState }
