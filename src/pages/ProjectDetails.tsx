import { useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

// This is a placeholder for your project data.
// In a real app, you might fetch this from a database or a file.
const projectDatabase: { [key: string]: any } = {
  'studynium-ai': {
    title: 'Studynium AI',
    description: 'A next-generation learning platform designed to help students master complex subjects through interactive, AI-powered modules. This entire project is actively being developed by our current internship cohort.',
    status: 'In Development',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Python', 'Flask'],
  }
}

export const ProjectDetail = () => {
  const { projectId } = useParams<{ projectId: string }>()
  
  // Find the project from our "database"
  const project = projectId ? projectDatabase[projectId] : null

  if (!project) {
    return (
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold">Project Not Found</h1>
        <p className="mt-4">
          We couldn't find a project with that ID.
        </p>
        <Link to="/projects" className="mt-8 inline-block text-[#3D5A80]">
          &larr; Back to all projects
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4">
      {/* Back button */}
      <Link 
        to="/projects" 
        className="group mb-8 inline-flex items-center text-sm font-medium text-[#3D5A80] hover:text-[#EE6C4D]"
      >
        <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Back to All Projects
      </Link>

      {/* Header */}
      <span 
        className={`rounded-full px-3 py-1 text-xs font-medium text-white
        ${project.status === 'In Development' ? 'bg-[#3D5A80]' : 'bg-green-600'}`}
      >
        {project.status}
      </span>
      <h1 className="mt-4 text-4xl font-extrabold text-[#293241] sm:text-5xl">
        {project.title}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-[#293241] md:text-xl">
        {project.description}
      </p>

      {/* Placeholder Image */}
      <div className="my-10 flex h-80 w-full items-center justify-center rounded-lg bg-[#98C1D9] text-white">
        <span className="text-2xl">Project Image / Demo</span>
      </div>

      {/* Details */}
      <div className="grid gap-12 md:grid-cols-3">
        {/* Column 1: Tech Stack */}
        <div className="md:col-span-1">
          <h3 className="text-2xl font-bold text-[#293241]">Tech Stack</h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech: string) => (
              <span key={tech} className="rounded-full bg-[#E0FBFC] px-3 py-1 text-sm font-medium text-[#3D5A80]">
                {tech}
              </span>
            ))}
          </div>
        </div>
        
        {/* Column 2: Goals (Placeholder) */}
        <div className="md:col-span-2">
          <h3 className="text-2xl font-bold text-[#293241]">Project Goals</h3>
          <p className="mt-4 text-base text-[#293241]">
            (Placeholder for project goals...)
          </p>
        </div>
      </div>
    </div>
  )
}
