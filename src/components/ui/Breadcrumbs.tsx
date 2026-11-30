import { Link } from 'react-router-dom'

export function Breadcrumbs({ items, light = false }: { items: { label: string; to?: string }[]; light?: boolean }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.16em] ${light ? 'text-ivory/75' : 'text-mute'}`}>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.to ? (
              <Link to={item.to} className={light ? 'hover:text-ivory' : 'hover:text-forest'}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
