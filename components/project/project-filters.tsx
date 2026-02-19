'use client'

import { Search, SlidersHorizontal } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { categories } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

interface ProjectFiltersProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  selectedCategory: string
  onCategoryChange: (category: string) => void
  verifiedOnly: boolean
  onVerifiedChange: (verified: boolean) => void
}

export function ProjectFilters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  verifiedOnly,
  onVerifiedChange,
}: ProjectFiltersProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search projects by name, category, or creator..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="h-10 rounded-xl pl-10"
          />
        </div>
        <Button
          variant={verifiedOnly ? 'default' : 'outline'}
          size="sm"
          onClick={() => onVerifiedChange(!verifiedOnly)}
          className="gap-2"
        >
          <SlidersHorizontal className="size-4" />
          Verified Only
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <Badge
            key={cat}
            variant={selectedCategory === cat ? 'default' : 'outline'}
            className={cn(
              'cursor-pointer px-3 py-1.5 text-xs transition-colors',
              selectedCategory === cat
                ? 'bg-primary text-primary-foreground'
                : 'hover:bg-muted',
            )}
            onClick={() => onCategoryChange(cat)}
          >
            {cat}
          </Badge>
        ))}
      </div>
    </div>
  )
}
