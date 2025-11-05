import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

// Reusable Project Card
const ProjectCard = ({ title, description, link, status }: {
  title: string,
  description: string,
  link: string,
  status: 'In Development' | 'Completed'
}) => (
  <div className="flex flex-col rounded-lg border border-neutral-200 bg-white shadow-lg transition-all hover:shadow-xl">
    <div className="flex-1 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-[#293241]">{title}</h3>
        <span 
          className={`rounded-full px-3 py-1 text-xs font-medium text-white
          ${status === 'In Development' ? 'bg-[#3D5A80]' : 'bg-green-600'}`}
        >
          {status}
        </span>
      </div>
      <p className="mt-3 text-base text-[#293241]">{description}</p>
    </div>
    <div className="rounded-b-lg border-t border-neutral-100 bg-neutral-50 p-4">
      <Link
        to={link}
        className="group flex items-center justify-end text-sm font-medium text-[#3D5A80] hover:text-[#EE6C4D]"
      >
        View Project Details
        <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  </div>
)

export const Projects = () => {
  return (
    <div className="flex flex-col space-y-16">
      {/* --- 1. Hero Section --- */}
      <section className="container mx-auto mt-12 px-4 text-center">
        <h1 className="text-4xl font-extrabold text-[#293241] sm:text-5xl md:text-6xl">
          Our Open-Source
          <br />
          <span className="text-[#3D5A80]">Knowledge Base.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-[#293241] md:text-xl">
          Every project is a learning opportunity and a contribution to the
          community. See what our interns are building right now.
        </p>
      </section>

      {/* --- 2. Project Grid --- */}
      <section className="container mx-auto px-4">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {/* Project 1: Studynium AI */}
          <ProjectCard
            title="Studynium AI"
            description="A next-generation learning platform designed to help students master complex subjects through interactive, AI-powered modules."
            link="/projects/studynium-ai" // This is our dynamic link
            status="In Development"
          />
          {/* Add more ProjectCards here as they are created */}
          <div className="flex min-h-[200px] items-center justify-center rounded-lg border-2 border-dashed border-[#98C1D9]">
            <p className="text-lg text-[#98C1D9]">More Projects Coming Soon...</p>
          </div>
        </div>
      </section>
    </div>
  )
}
