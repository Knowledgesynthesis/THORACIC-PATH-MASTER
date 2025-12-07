import { cn } from '@/lib/utils'
import { LucideIcon } from 'lucide-react'

interface ContentSectionProps {
  title: string
  icon?: LucideIcon
  children: React.ReactNode
  className?: string
}

export function ContentSection({ title, icon: Icon, children, className }: ContentSectionProps) {
  return (
    <section className={cn('mb-8', className)}>
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        {Icon && <Icon className="h-5 w-5 text-primary" />}
        {title}
      </h2>
      <div className="space-y-4">
        {children}
      </div>
    </section>
  )
}

interface ConceptCardProps {
  title: string
  description: string
  features?: string[]
  icon?: LucideIcon
  color?: string
  pitfall?: string
}

export function ConceptCard({ title, description, features, icon: Icon, color = 'bg-primary', pitfall }: ConceptCardProps) {
  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-start gap-3 mb-3">
        {Icon && (
          <div className={cn('w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0', color)}>
            <Icon className="h-5 w-5 text-white" />
          </div>
        )}
        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-sm text-muted-foreground mt-1">{description}</p>
        </div>
      </div>
      {features && features.length > 0 && (
        <ul className="mt-3 space-y-1.5 text-sm">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-primary mt-1">•</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      )}
      {pitfall && (
        <div className="mt-3 p-3 rounded-lg bg-yellow-500/10 border border-yellow-500/30">
          <p className="text-sm text-yellow-700 dark:text-yellow-400">
            <strong>Pitfall:</strong> {pitfall}
          </p>
        </div>
      )}
    </div>
  )
}

interface IHCTableProps {
  markers: Array<{
    marker: string
    positive: string[]
    negative: string[]
    notes?: string
  }>
}

export function IHCTable({ markers }: IHCTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b">
            <th className="text-left p-3 font-semibold">Marker</th>
            <th className="text-left p-3 font-semibold text-green-500">Positive In</th>
            <th className="text-left p-3 font-semibold text-red-500">Negative In</th>
            <th className="text-left p-3 font-semibold text-muted-foreground">Notes</th>
          </tr>
        </thead>
        <tbody>
          {markers.map((marker, i) => (
            <tr key={i} className="border-b last:border-0">
              <td className="p-3 font-medium">{marker.marker}</td>
              <td className="p-3 text-green-600 dark:text-green-400">{marker.positive.join(', ')}</td>
              <td className="p-3 text-red-600 dark:text-red-400">{marker.negative.join(', ')}</td>
              <td className="p-3 text-muted-foreground">{marker.notes || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface DiagramBoxProps {
  title: string
  children: React.ReactNode
  caption?: string
}

export function DiagramBox({ title, children, caption }: DiagramBoxProps) {
  return (
    <div className="rounded-xl border bg-card overflow-hidden">
      <div className="p-3 border-b bg-muted/50">
        <h4 className="font-medium text-sm">{title}</h4>
      </div>
      <div className="p-6 flex items-center justify-center min-h-[200px]">
        {children}
      </div>
      {caption && (
        <div className="p-3 border-t bg-muted/30">
          <p className="text-xs text-muted-foreground text-center">{caption}</p>
        </div>
      )}
    </div>
  )
}
