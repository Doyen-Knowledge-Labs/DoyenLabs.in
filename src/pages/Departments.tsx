import { Briefcase, GraduationCap } from 'lucide-react'

const DepartmentCard = ({ icon, title, description }: {
  icon: React.ReactNode,
  title: string,
  description: string
}) => (
  <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-lg transition-all hover:shadow-xl">
    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E0FBFC] text-[#3D5A80]">
      {icon}
    </div>
    <h3 className="mt-4 text-2xl font-bold text-[#293241]">{title}</h3>
    <p className="mt-2 text-base text-[#293241]">{description}</p>
  </div>
)

export const Departments = () => {
  return (
    <div className="flex flex-col space-y-16">
      {/* --- 1. Hero Section --- */}
      <section className="container mx-auto mt-12 px-4 text-center">
        <h1 className="text-4xl font-extrabold text-[#293241] sm:text-5xl md:text-6xl">
          Our Centers of
          <br />
          <span className="text-[#3D5A80]">Excellence.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-[#293241] md:text-xl">
          Each department at Doyen Knowledge Labs is a "lab" in itself—a place
          for innovation, mentorship, and building commercial-grade products.
        </p>
      </section>

      {/* --- 2. Department Cards --- */}
      <section className="container mx-auto px-4">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          {/* Card 1: Web Dev */}
          <DepartmentCard
            icon={<Briefcase className="h-6 w-6" />}
            title="Web Development"
            description="The Web Development department handles all client-facing projects, from enterprise-level applications to responsive marketing sites. This team leads the 4 and 5-month internship tracks, focusing on React, TypeScript, and modern deployment."
          />
          {/* Card 2: UI/UX */}
          <DepartmentCard
            icon={<GraduationCap className="h-6 w-6" />}
            title="UI/UX Design"
            description="The UI/UX Design department ensures every project is beautiful, accessible, and human-centered. This team works with all interns to teach design principles, prototyping, and how to build for the user first."
          />
        </div>
      </section>
    </div>
  )
}
