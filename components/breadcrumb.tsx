import Link from "next/link"
import { ChevronRight } from "lucide-react"

interface BreadcrumbItem {
  label: string
  href: string
}

interface BreadcrumbProps {
  items: BreadcrumbItem[]
}

export function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className="py-3 px-4 bg-gray-100">
      <ol className="flex items-center space-x-1 text-sm">
        <li>
          <Link href="/" className="text-gray-600 hover:text-green-600">
            Home
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            <ChevronRight className="h-4 w-4 text-gray-400 mx-1" />
            {index === items.length - 1 ? (
              <span className="font-medium text-gray-800">{item.label}</span>
            ) : (
              <Link href={item.href} className="text-gray-600 hover:text-green-600">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
