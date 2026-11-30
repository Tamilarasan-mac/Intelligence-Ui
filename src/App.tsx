import { ThemeProvider } from '@/lib/theme'
import { Background } from '@/components/Background'
import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { ProjectCarousel } from '@/components/projects/ProjectCarousel'
import { ProjectDetail } from '@/components/projects/ProjectDetail'
import { Skills } from '@/components/sections/Skills'
import { About } from '@/components/sections/About'
import { getProject } from '@/data/projects'
import { audio } from '@/lib/audio'
import { useEffect, useState } from 'react'

export default function App() {
  const [selectedProject, setSelectedProject] = useState<{ id: string } | null>(null)
  const [launchedProjectId, setLaunchedProjectId] = useState<string | null>(null)

  useEffect(() => {
    audio.initTypingListener()
  }, [])

  const project = selectedProject ? getProject(selectedProject.id as any) : null

  const handleSelect = (project: { id: string }) => {
    setSelectedProject(project)
    setLaunchedProjectId(null)
  }

  const handleLaunch = (id: string) => {
    setLaunchedProjectId(id)
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen relative selection:bg-accent selection:text-white">
        <Background accentOverride={project?.accentColor} />
        <Nav />

        <main className="relative z-10">
          {launchedProjectId ? (
            <ProjectDetail
              projectId={launchedProjectId}
              onClose={() => setLaunchedProjectId(null)}
            />
          ) : (
            <>
              <Hero />
              <ProjectCarousel
                selected={project ?? null}
                onSelect={handleSelect}
                onLaunch={handleLaunch}
              />
              <Skills />
              <About />
            </>
          )}
        </main>
      </div>
    </ThemeProvider>
  )
}
