import type { ReactNode } from 'react'
import { step } from '@/lib/motion'

export function PageIntro({ title, children }: { title: string, children: ReactNode }) {
  return (
    <div className="page-intro">
      <h1 className="unmask">{title}</h1>
      <div className="enter" style={step(2)}>{children}</div>
    </div>
  )
}
