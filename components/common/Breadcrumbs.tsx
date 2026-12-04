import { ChevronRight } from 'lucide-react'
import Link from 'next/link'

export function Breadcrumbs({
  trail,
  className = '',
}: {
  trail: [string, string?][]
  className?: string
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`mb-3 text-[11px] tracking-wider uppercase ${className}`}
    >
      <ol className="flex flex-wrap items-center gap-1.5">
        <li>
          <Link href="/" className="inline-block py-2 hover:text-gold">
            Home
          </Link>
        </li>
        {trail.map(([label, href]) => (
          <li key={label} className="flex items-center gap-1.5">
            <ChevronRight size={12} aria-hidden="true" />
            {href ? (
              <Link href={href} className="inline-block py-2 hover:text-gold">
                {label}
              </Link>
            ) : (
              <span aria-current="page" className="opacity-70">
                {label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
