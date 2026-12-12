import { useState } from 'react'

function AddProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Web Application',
    technologies: '',
    image: '',
    demo: '',
    github: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const newProject = {
      id: Date.now(),
      ...formData,
      technologies: formData.technologies
        .split(',')
        .map((technology) => technology.trim())
        .filter(Boolean),
      image:
        formData.image.trim() ||
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      demo: formData.demo.trim() || '#',
      github: formData.github.trim() || '#',
    }

    onAddProject(newProject)

    setFormData({
      title: '',
      description: '',
      category: 'Web Application',
      technologies: '',
      image: '',
      demo: '',
      github: '',
    })
  }

  return (
    <section className="add-project-section" id="add-project">
      <div className="section-heading">
        <span className="section-label">CONTRIBUTE</span>
        <h2>Add a New Project</h2>
        <p>Share something you've built with the world.</p>
      </div>

      <form className="project-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Project Title *</label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Enter project title"
            value={formData.title}
            onChange={handleChange}
            required
            maxLength={60}
          />
        </div>

        <div className="form-group">
          <label htmlFor="category">Category *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option>Web Application</option>
            <option>Website</option>
            <option>Mobile Application</option>
            <option>AI & Technology</option>
            <option>Creative Project</option>
            <option>Other</option>
          </select>
        </div>

        <div className="form-group full-width">
          <label htmlFor="description">Description *</label>
          <textarea
            id="description"
            name="description"
            placeholder="Describe your project..."
            value={formData.description}
            onChange={handleChange}
            required
            rows="4"
            maxLength={250}
          />
        </div>

        <div className="form-group full-width">
          <label htmlFor="technologies">Technologies *</label>
          <input
            id="technologies"
            name="technologies"
            type="text"
            placeholder="React, JavaScript, CSS"
            value={formData.technologies}
            onChange={handleChange}
            required
          />
          <small>Separate technologies with commas.</small>
        </div>

        <div className="form-group full-width">
          <label htmlFor="image">Project Image URL</label>
          <input
            id="image"
            name="image"
            type="url"
            placeholder="https://example.com/image.jpg"
            value={formData.image}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="demo">Live Demo URL</label>
          <input
            id="demo"
            name="demo"
            type="url"
            placeholder="https://example.com"
            value={formData.demo}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="github">GitHub URL</label>
          <input
            id="github"
            name="github"
            type="url"
            placeholder="https://github.com/username/project"
            value={formData.github}
            onChange={handleChange}
          />
        </div>

        <button type="submit" className="submit-button">
          Publish Project ↗
        </button>
      </form>
    </section>
  )
}

export default AddProjectForm
