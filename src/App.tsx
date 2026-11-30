import { ThemeProvider } from '@/lib/theme'
import { Background } from '@/components/Background'
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { ProjectCarousel } from '@/components/ProjectCarousel'
import { getProject } from '@/data/projects'
import { useState } from 'react'

export default function App() {
  const [selectedProject, setSelectedProject] = useState<{ id: string } | null>(null)

  const handleSelect = (project: { id: string }) => {
    setSelectedProject(project)
  }

  const project = selectedProject ? getProject(selectedProject.id as any) : null

  return (
    <ThemeProvider>
      <div className="min-h-screen relative selection:bg-blue-highlight selection:text-white">
        <Background theme="dark" />
        <Nav />

        <main className="relative z-10">
          <Hero />
          <ProjectCarousel
            selected={project ?? null}
            onSelect={handleSelect}
          />
        </main>
      </div>
    </ThemeProvider>
  )
}
