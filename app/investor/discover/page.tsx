'use client'

import { useState, useMemo } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { ProjectCard } from '@/components/project/project-card'
import { ProjectFilters } from '@/components/project/project-filters'
import { getProjects } from '@/lib/store'

export default function ProjectDiscoveryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All Categories')
  const [verifiedOnly, setVerifiedOnly] = useState(false)

  const projects = getProjects()

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesSearch =
        !searchQuery ||
        p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.creatorName.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = selectedCategory === 'All Categories' || p.category === selectedCategory

      const matchesVerified = !verifiedOnly || p.verified

      return matchesSearch && matchesCategory && matchesVerified
    })
  }, [projects, searchQuery, selectedCategory, verifiedOnly])

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Discover Projects</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Browse and filter verified investment opportunities across all categories.
          </p>
        </div>

        <ProjectFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          verifiedOnly={verifiedOnly}
          onVerifiedChange={setVerifiedOnly}
        />

        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            Showing {filtered.length} project{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-lg font-medium text-foreground">No projects found</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Try adjusting your filters or search terms.
            </p>
          </div>
        )}
      </div>
    </DashboardLayout>
  )
}
