import { Link } from 'react-router-dom'
import { Code, Smartphone, Rocket } from 'lucide-react'

// Reusable Program Card
const ProgramCard = ({ icon, duration, title, description, skills }: {
  icon: React.ReactNode,
  duration: string,
  title: string,
  description: string,
  skills: string[]
}) => (
  <div className="flex flex-col rounded-lg border border-neutral-200 bg-white shadow-lg">
    <div className="flex-1 p-6">
      <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E0FBFC] text-[#3D5A80]">
        {icon}
      </div>
      <p className="text-sm font-medium uppercase text-[#3D5A80]">{duration}</p>
      <h3 className="mt-2 text-2xl font-bold text-[#293241]">{title}</h3>
      <p className="mt-3 text-base text-[#293241]">{description}</p>
      <hr className="my-4" />
      <p className="text-sm font-bold text-[#293241]">Key Skills You'll Learn:</p>
      <ul className="mt-2 space-y-1">
        {skills.map((skill) => (
          <li key={skill} className="text-sm text-[#293241]">{skill}</li>
        ))}
      </ul>
    </div>
    <div className="rounded-b-lg bg-neutral-50 p-6">
      <Link
        to="/#contact"
        className="block w-full rounded-full bg-[#EE6C4D] px-5 py-3 text-center font-medium text-white shadow-md transition-all hover:opacity-90"
      >
        Apply Now
      </Link>
    </div>
  </div>
)

export const Internships = () => {
  return (
    <div className="flex flex-col space-y-16">
      {/* --- 1. Hero Section --- */}
      <section className="container mx-auto mt-12 px-4 text-center">
        <h1 className="text-4xl font-extrabold text-[#293241] sm:text-5xl md:text-6xl">
          Build Your Portfolio.
          <br />
          <span className="text-[#3D5A80]">Launch Your Career.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-[#293241] md:text-xl">
          Our internship programs are designed to be an intensive, hands-on 
          experience. You won't just learn theory; you'll build real software.
        </p>
      </section>

      {/* --- 2. Program Details --- */}
      <section className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Card 1: 4 Months */}
          <ProgramCard
            icon={<Code className="h-6 w-6" />}
            duration="4-Month Program"
            title="Web Foundations"
            description="Perfect for aspiring web developers. This track focuses on building and designing modern, responsive websites from the ground up."
            skills={['React & TypeScript', 'Tailwind CSS', 'UI/UX Principles', 'Vite', 'Vercel Deployment']}
          />
          {/* Card 2: 5 Months */}
          <ProgramCard
            icon={<Smartphone className="h-6 w-6" />}
            duration="5-Month Program"
            title="Full-Stack Development"
            description="Dive deeper into the stack. This program covers both front-end and back-end development, culminating in a full-scale application."
            skills={['Advanced React', 'Node.js & Express', 'Database Management (SQL/NoSQL)', 'API Design']}
          />
          {/* Card 3: 6 Months */}
          <ProgramCard
            icon={<Rocket className="h-6 w-6" />}
            duration="6-Month Program"
            title="Core Software & Cross Platform App Development fot IT"
            description="For those who want to work closer to the metal. This track explores desktop applications, mobile appliication development using tech stacks like KMP, Flutter and React Naitive."
            skills={['Python/C++', 'Cross Platform App Dev (React Native, Kotlin Multiplatform and Flutter)', 'Advanced Algorithms']}
          />
        </div>
      </section>

      {/* --- 3. Our Value Proposition (Transparency) --- */}
      <section className="bg-[#E0FBFC]">
        <div className="container mx-auto grid items-center gap-12 px-4 py-16 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase text-[#3D5A80]">Our Model</span>
            <h2 className="mt-2 text-3xl font-bold text-[#293241] sm:text-4xl">
              An Investment in Your Future
            </h2>
            <p className="mt-4 text-lg text-[#293241]">
              Our "pay-to-enroll" model is built on transparency and value. We're not just a bootcamp; we're a mentored lab.
            </p>
            <p className="mt-4 text-lg text-[#293241]">
              The enrollment fee allows us to provide you with 1-on-1 access to senior developers, a structured curriculum, all necessary software services, and a formal, verifiable certificate of completion. This isn't just a cost; it's an investment in a high-quality portfolio piece that will make you stand out.
            </p>
          </div>
          <div className="flex h-full flex-col justify-center rounded-lg bg-white p-6 shadow-lg">
            <h3 className="text-2xl font-bold text-[#293241]">What You Get:</h3>
            <ul className="mt-4 list-inside list-disc space-y-2 text-lg text-[#293241]">
              <li>Direct Mentorship from Department Heads</li>
              <li>A Real-World Project for Your Portfolio</li>
              <li>Experience in a Collaborative Team Environment</li>
              <li>A Formal Certificate of Completion</li>
              <li>A Practical Application of Your Theoretical Knowledge</li>
              <li>Career & Resume Guidance</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}
