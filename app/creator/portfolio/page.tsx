'use client'

import { useState } from 'react'
import { DashboardLayout } from '@/components/layout/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Plus, X, ExternalLink, Pencil, Trash2 } from 'lucide-react'

interface PortfolioItem {
  id: string
  title: string
  description: string
  url: string
  category: string
  year: string
}

const initialItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'Solar Micro-Grid Pilot',
    description: 'Deployed a 500-household solar micro-grid in rural Kenya, providing reliable electricity and reducing carbon emissions by 200 tons annually.',
    url: 'https://example.com',
    category: 'Clean Energy',
    year: '2023',
  },
  {
    id: '2',
    title: 'Water Treatment Initiative',
    description: 'Designed and implemented a community-scale water treatment plant serving 5,000+ people with clean drinking water in Southeast Asia.',
    url: 'https://example.com',
    category: 'Water & Sanitation',
    year: '2022',
  },
  {
    id: '3',
    title: 'AgriTech Research Grant',
    description: 'Led a research program on precision agriculture techniques that improved crop yields by 25% for smallholder farmers.',
    url: 'https://example.com',
    category: 'Agriculture',
    year: '2021',
  },
]

export default function PortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>(initialItems)
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    url: '',
    category: '',
    year: '',
  })

  const handleAdd = () => {
    if (!formData.title) return
    const newItem: PortfolioItem = {
      id: Date.now().toString(),
      ...formData,
    }
    setItems([newItem, ...items])
    setFormData({ title: '', description: '', url: '', category: '', year: '' })
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <DashboardLayout>
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Portfolio</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Showcase your past projects and accomplishments to build credibility.
            </p>
          </div>
          <Button onClick={() => setShowForm(true)} className="gap-2">
            <Plus className="size-4" />
            Add Project
          </Button>
        </div>

        {showForm && (
          <Card className="border-2 border-primary/20">
            <CardHeader className="flex-row items-center justify-between">
              <CardTitle className="text-base">Add Portfolio Item</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => setShowForm(false)}>
                <X className="size-4" />
              </Button>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Project Title</label>
                  <Input
                    placeholder="Project name"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="h-10 rounded-xl"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Category</label>
                  <Input
                    placeholder="e.g., Clean Energy"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="h-10 rounded-xl"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">URL</label>
                  <Input
                    placeholder="https://..."
                    value={formData.url}
                    onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                    className="h-10 rounded-xl"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-foreground">Year</label>
                  <Input
                    placeholder="e.g., 2024"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    className="h-10 rounded-xl"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-foreground">Description</label>
                <textarea
                  placeholder="Describe the project and your role..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="min-h-24 rounded-xl border border-input bg-transparent px-3 py-2 text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none"
                />
              </div>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
                <Button onClick={handleAdd}>Add to Portfolio</Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Card key={item.id} className="border-border/60 transition-shadow hover:shadow-md">
              <CardContent className="flex flex-col gap-3 pt-6">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                    <span className="text-xs text-muted-foreground">{item.year}</span>
                  </div>
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon-sm" className="text-muted-foreground hover:text-foreground">
                      <Pencil className="size-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="text-muted-foreground hover:text-destructive"
                      onClick={() => handleDelete(item.id)}
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>
                </div>
                <h3 className="text-base font-semibold text-foreground">{item.title}</h3>
                <p className="line-clamp-3 text-sm text-muted-foreground">{item.description}</p>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-auto flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    View Project <ExternalLink className="size-3.5" />
                  </a>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {items.length === 0 && (
          <Card className="border-border/60">
            <CardContent className="flex flex-col items-center justify-center py-16 text-center">
              <p className="text-lg font-medium text-foreground">No portfolio items yet</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Add your past projects to showcase your track record.
              </p>
              <Button className="mt-4" onClick={() => setShowForm(true)}>
                <Plus className="mr-2 size-4" />
                Add First Project
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
