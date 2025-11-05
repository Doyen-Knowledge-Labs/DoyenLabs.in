import { useState } from 'react'
import { Link } from 'react-router-dom'
import Stepper, { Step } from '../components/Stepper' // Import our new Stepper!
import { Briefcase, GraduationCap, Code } from 'lucide-react' // Icons for our service cards

// --- Reusable Input Field Component ---
// Added error display logic
const Input = (props: React.InputHTMLAttributes<HTMLInputElement> & { error?: string }) => (
  <div>
    <input
      {...props}
      className={`w-full rounded-md border px-3 py-2 text-base text-[#293241] placeholder-neutral-400 focus:outline-none focus:ring-1
        ${props.error 
          ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
          : 'border-[#98C1D9] focus:border-[#3D5A80] focus:ring-[#3D5A80]'
        }
      `}
    />
    {props.error && <p className="mt-1 text-sm text-red-600">{props.error}</p>}
  </div>
)

// --- Reusable Textarea Component ---
// Added error display logic
const Textarea = (props: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { error?: string }) => (
  <div>
    <textarea
      {...props}
      rows={4}
      className={`w-full rounded-md border px-3 py-2 text-base text-[#293241] placeholder-neutral-400 focus:outline-none focus:ring-1
        ${props.error 
          ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
          : 'border-[#98C1D9] focus:border-[#3D5A80] focus:ring-[#3D5A80]'
        }
      `}
    />
    {props.error && <p className="mt-1 text-sm text-red-600">{props.error}</p>}
  </div>
)

// --- Reusable Radio Button Component ---
const RadioPill = ({ id, name, value, label, checked, onChange }: {
  id: string,
  name: string,
  value: string,
  label: string,
  checked: boolean,
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
}) => (
  <div className="flex-1">
    <input
      type="radio"
      id={id}
      name={name}
      value={value}
      checked={checked}
      onChange={onChange}
      className="peer hidden"
    />
    <label
      htmlFor={id}
      className={`block w-full cursor-pointer rounded-full border border-[#98C1D9] py-3 px-4 text-center text-sm font-medium transition-all
        ${checked
          ? 'border-[#3D5A80] bg-[#3D5A80] text-white'
          : 'text-[#293241] hover:border-[#3D5A80]'
        }
      `}
    >
      {label}
    </label>
  </div>
)

// --- Main Home Page Component ---
export const Home = () => {
  // State for our contact form
  const [formState, setFormState] = useState({
    userType: 'student',
    name: '',
    email: '',
    company: '',
    interest: '',
    message: ''
  })
  
  // --- ADDED STATE FOR ERRORS ---
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormState(prev => ({ ...prev, [name]: value }))
    // Clear the error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleUserTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormState(prev => ({ ...prev, userType: e.target.value }))
    setErrors({}); // Clear all errors when user type changes
  }

  // --- ADDED EMAIL REGEX VALIDATOR ---
  const validateEmail = (email: string) => {
    return String(email)
      .toLowerCase()
      .match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
  };

  // --- ADDED VALIDATION LOGIC ---
  const handleStepValidation = (step: number) => {
    const newErrors: { [key: string]: string } = {};
    let isValid = true;

    // --- Validation for Step 2 ---
    if (step === 2) {
      if (!formState.name.trim()) {
        newErrors.name = "Name is required.";
        isValid = false;
      }
      if (!formState.email.trim()) {
        newErrors.email = "Email is required.";
        isValid = false;
      } else if (!validateEmail(formState.email)) {
        newErrors.email = "Invalid email address.";
        isValid = false;
      }
      
      if (formState.userType === 'company' && !formState.company.trim()) {
        newErrors.company = "Company name is required.";
        isValid = false;
      }
      if (formState.userType === 'student' && !formState.interest.trim()) {
        newErrors.interest = "Please tell us what interests you.";
        isValid = false;
      }
    }
    // --- Validation for Step 3 ---
    else if (step === 3) {
      if (!formState.message.trim()) {
        newErrors.message = "Message is required.";
        isValid = false;
      }
    }
    // Step 1 (User Type) and Step 4 (Review) are always valid

    setErrors(newErrors);
    return isValid;
  };

  return (
    <div className="flex flex-col space-y-24">
      {/* --- 1. Hero Section --- */}
      <section className="container mx-auto mt-12 px-4 text-center">
        <h1 className="text-4xl font-extrabold text-[#293241] sm:text-5xl md:text-6xl">
          Where Student Potential
          <br />
          Meets <span className="text-[#3D5A80]">Open Source Innovation.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-[#293241] md:text-xl">
          We are a technology lab that builds powerful open-source software by
          mentoring the next generation of developers. We turn academic
          knowledge into real-world impact.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            to="/internships"
            className="rounded-full bg-[#EE6C4D] px-8 py-3 text-lg font-medium text-white shadow-lg transition-all hover:opacity-90"
          >
            View Internship Programs
          </Link>
          <Link
            to="/projects"
            className="rounded-full bg-[#E0FBFC] px-8 py-3 text-lg font-medium text-[#293241] shadow-lg transition-all hover:bg-[#98C1D9]"
          >
            Know About Our Projects
          </Link>
        </div>
      </section>

      {/* --- 2. "What We Do" Section (Departments) --- */}
      <section className="container mx-auto px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#293241] sm:text-4xl">
            From Core Labs to Commercial-Grade Solutions
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-[#293241]">
            Doyen Knowledge Labs operates at the intersection of education and industry. 
            We mentor students in our core labs while delivering top-tier web and design services to our clients.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-lg">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E0FBFC] text-[#3D5A80]">
              <Briefcase className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-2xl font-bold text-[#29324al]">Web Development</h3>
            <p className="mt-2 text-[#293241]">
              Our expert-led team builds fast, scalable, and secure websites that drive business growth. We deliver commercial-grade web applications for clients of all sizes.
            </p>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-lg">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E0FBFC] text-[#3D5A80]">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-2xl font-bold text-[#293241]">UI/UX Design</h3>
            <p className="mt-2 text-[#293241]">
              We craft intuitive and beautiful user experiences. Our design department focuses on human-centered design to make technology accessible and engaging for everyone.
            </p>
          </div>
          <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-lg">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#E0FBFC] text-[#3D5A80]">
              <Code className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-2xl font-bold text-[#293241]">Open Source Labs</h3>
            <p className="mt-2 text-[#293241]">
              Our heart beats for open source. We manage and contribute to innovative projects, providing a real-world environment for our interns to learn, collaborate, and build.
            </p>
          </div>
        </div>
      </section>

      {/* --- 3. About Us Section --- */}
      <section id="about" className="container mx-auto scroll-mt-20 px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#293241] sm:text-4xl">
            Bridging the Gap Between Talent and Industry
          </h2>
        </div>
        <div className="mx-auto mt-6 max-w-3xl text-center text-lg text-[#293241]">
          <p>
            Founded on the principle that experience is the best teacher, Doyen Knowledge Labs was created to solve a simple problem: talented students need real-world projects, and the tech industry needs a pipeline of skilled, passionate developers.
          </p>
          <p className="mt-4">
            We are the 'Doyen'—a collective of respected experts—guiding the next generation. Our 'Knowledge Labs' are where theory is put into practice, creating a deep ocean of expertise that benefits both our students and our clients.
          </p>
        </div>
      </section>

      {/* --- 4. Featured Project Section --- */}
      <section className="bg-[#E0FBFC]">
        <div className="container mx-auto grid items-center gap-8 px-4 py-16 md:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase text-[#3D5A80]">Featured Project</span>
            <h2 className="mt-2 text-3xl font-bold text-[#293241] sm:text-4xl">
              Studynium AI
            </h2>
            <p className="mt-4 text-lg text-[#293241]">
              Take a look at our flagship open-source initiative. Studynium AI is a next-generation learning platform designed to help students master complex subjects through interactive, AI-powered modules. This entire project is actively being developed by our current internship cohort.
            </p>
            <div className="mt-8">
              <Link
                to="/projects/studynium-ai"
                className="rounded-full bg-[#3D5A80] px-8 py-3 text-lg font-medium text-white shadow-lg transition-all hover:bg-[#293241]"
              >
                See Project Details
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="flex h-64 w-full items-center justify-center rounded-lg bg-[#98C1D9] text-white">
              <span className="text-lg">Project Image Placeholder</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- 5. Contact Section --- */}
      <section id="contact" className="container mx-auto scroll-mt-20 px-4">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#293241] sm:text-4xl">
            Let's Build Something Together
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg text-[#293241]">
            Whether you're a student ready to start your career or a company 
            looking for a world-class development partner, we want to hear from you.
          </p>
        </div>

        <div className="mt-12">
          <Stepper
            // --- PASS THE VALIDATION FUNCTION ---
            onBeforeNext={handleStepValidation}
            onFinalStepCompleted={() => alert("Form submitted!")}
            backButtonText="Previous"
            nextButtonText="Next"
          >
            {/* --- Step 1: User Type --- */}
            <Step>
              <h3 className="text-lg font-semibold text-[#293241]">Who are you?</h3>
              <p className="mt-1 text-sm text-neutral-600">This helps us route your request to the right team.</p>
              <div className="mt-4 flex w-full gap-4">
                <RadioPill
                  id="user-student"
                  name="userType"
                  value="student"
                  label="I'm a Student"
                  checked={formState.userType === 'student'}
                  onChange={handleUserTypeChange}
                />
                <RadioPill
                  id="user-company"
                  name="userType"
                  value="company"
                  label="I'm a Company"
                  checked={formState.userType === 'company'}
                  onChange={handleUserTypeChange}
                />
              </div>
            </Step>
            
            {/* --- Step 2: Details (Dynamic) --- */}
            <Step>
              <h3 className="text-lg font-semibold text-[#293241]">Your Details</h3>
              <p className="mt-1 text-sm text-neutral-600">Please fill in your information below.</p>
              <div className="mt-4 space-y-4">
                <Input
                  name="name"
                  placeholder="Your Full Name"
                  value={formState.name}
                  onChange={handleFormChange}
                  error={errors.name}
                />
                <Input
                  name="email"
                  type="email"
                  placeholder="Your Email Address"
                  value={formState.email}
                  onChange={handleFormChange}
                  error={errors.email}
                />
                {formState.userType === 'company' && (
                  <Input
                    name="company"
                    placeholder="Your Company's Name"
                    value={formState.company}
                    onChange={handleFormChange}
                    error={errors.company}
                  />
                )}
                {formState.userType === 'student' && (
                  <Input
                    name="interest"
                    placeholder="What program interests you? (e.g., 4-month web)"
                    value={formState.interest}
                    onChange={handleFormChange}
                    error={errors.interest}
                  />
                )}
              </div>
            </Step>
            
            {/* --- Step 3: Message --- */}
            <Step>
              <h3 className="text-lg font-semibold text-[#293241]">Your Message</h3>
              <p className="mt-1 text-sm text-neutral-600">
                {formState.userType === 'student'
                  ? "Tell us a bit about yourself and why you want to join."
                  : "How can we help your business?"
                }
              </p>
              <div className="mt-4">
                <Textarea
                  name="message"
                  placeholder="Your message..."
                  value={formState.message}
                  onChange={handleFormChange}
                  error={errors.message}
                />
              </div>
            </Step>

            {/* --- Step 4: Review & Submit --- */}
            <Step>
              <h3 className="text-lg font-semibold text-[#293241]">Ready to Send?</h3>
              <p className="mt-1 text-sm text-neutral-600">
                Click "Complete" to send your message. We'll get back to you within 48 hours.
              </p>
              <div className="mt-4 rounded-lg border border-[#98C1D9] bg-neutral-50 p-4 text-sm">
                <p><strong>Name:</strong> {formState.name || '...'}</p>
                <p><strong>Email:</strong> {formState.email || '...'}</p>
                <p><strong>Role:</strong> {formState.userType}</p>
                <p><strong>Message:</strong> {formState.message.substring(0, 50) || '...'}{formState.message.length > 50 ? '...' : ''}</p>
              </div>
            </Step>
          </Stepper>
        </div>
      </section>
    </div>
  )
}

