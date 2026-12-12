import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SearchBar from './components/SearchBar'
import ProjectList from './components/ProjectList'
import AddProjectForm from './components/AddProjectForm'
import Footer from './components/Footer'
import initialProjects from './data/projects'
import './App.css'

function App() {
  const [projects, setProjects] = useState(initialProjects)
  const [searchTerm, setSearchTerm] = useState('')

  const handleAddProject = (newProject) => {
    setProjects((previousProjects) => [newProject, ...previousProjects])
    setSearchTerm('')
  }

  const filteredProjects = projects.filter((project) => {
    const searchValue = searchTerm.toLowerCase().trim()

    return (
      project.title.toLowerCase().includes(searchValue) ||
      project.description.toLowerCase().includes(searchValue) ||
      project.category.toLowerCase().includes(searchValue) ||
      project.technologies.some((technology) =>
        technology.toLowerCase().includes(searchValue),
      )
    )
  })

  return (
    <div className="app">
      <Navbar />

      <main>
        <Hero />

        <section className="projects-section" id="projects">
          <div className="section-heading projects-heading">
            <div>
              <span className="section-label">SELECTED WORK</span>
              <h2>Featured Projects<span>.</span></h2>
              <p>A collection of ideas, experiments and things I've built.</p>
            </div>

            <div className="project-count">
              <strong>{filteredProjects.length.toString().padStart(2, '0')}</strong>
              <span>PROJECTS</span>
            </div>
          </div>

          <SearchBar
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />

          <ProjectList projects={filteredProjects} />
        </section>

        <AddProjectForm onAddProject={handleAddProject} />
      </main>

      <Footer />
    </div>
  )
}

export default App
