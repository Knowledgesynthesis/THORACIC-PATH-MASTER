import { Link } from 'react-router-dom'
import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ModuleCardProps {
  title: string
  description: string
  icon: LucideIcon
  href: string
  color: string
  badge?: string
}

export function ModuleCard({ title, description, icon: Icon, href, color, badge }: ModuleCardProps) {
  return (
    <Link to={href} className="block">
      <div className={cn(
        'relative rounded-xl border bg-card p-4 card-hover cursor-pointer',
        'hover:border-primary/50'
      )}>
        {badge && (
          <span className="absolute top-2 right-2 text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary">
            {badge}
          </span>
        )}
        <div className={cn(
          'w-12 h-12 rounded-xl flex items-center justify-center mb-3',
          color
        )}>
          <Icon className="h-6 w-6 text-white" />
        </div>
        <h3 className="font-semibold mb-1">{title}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
      </div>
    </Link>
  )
}
