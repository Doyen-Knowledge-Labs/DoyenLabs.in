import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, Calendar, User } from 'lucide-react'

// This is a placeholder for your blog post data.
const blogPostDatabase: { [key: string]: any } = {
  'why-we-chose-react': {
    title: 'Why We Chose React and Vite for Our Company Website',
    author: 'Kavin (Founder)',
    date: 'November 4, 2025',
    content: `
      <p>When starting Doyen Knowledge Labs, our tech stack was a critical decision. We knew we needed something fast, modern, and scalable. After careful consideration, we landed on the combination of React, TypeScript, and Vite.</p>
      <h3 class="text-2xl font-bold mt-6 mb-3">Why React?</h3>
      <p>React's component-based architecture is a perfect fit for our "vibe coding" methodology. It allows us to build encapsulated pieces of UI, like our "PillNav" or the "Stepper" form, and reuse them. This modularity is key for long-term maintainability.</p>
      <h3 class="text-2xl font-bold mt-6 mb-3">Why TypeScript?</h3>
      <p>As a company focused on mentorship, teaching good habits is paramount. TypeScript's static typing helps catch errors at build time, not in production. It makes code more readable and self-documenting, which is a massive benefit when interns are rotating onto projects.</p>
      <h3 class="text-2xl font-bold mt-6 mb-3">The Secret Sauce: Vite</h3>
      <p>Vite is the real game-changer. Its blazing-fast Hot Module Replacement (HMR) and on-demand file serving mean we can iterate, debug, and "vibe code" in near-real-time. We've all felt the pain of slow build tools, and Vite solves it.</p>
    `
  },
  'the-power-of-open-source-internships': {
    title: 'The Power of Open-Source Internships',
    author: 'DKL Team',
    date: 'October 28, 2025',
    content: `
      <p>Traditional internships often involve "busy work." We've all been there. At Doyen Knowledge Labs, we believe in a different model.</p>
      <h3 class="text-2xl font-bold mt-6 mb-3">Building a Real Portfolio</h3>
      <p>Our entire internship program is built around contributing to live, open-source projects. When you're done, you don't just have a line on your resume; you have a public-facing project, a portfolio of commits, and real-world experience that you can *show* to future employers.</p>
      <p>This is the core of our "Doyen" philosophy: learning by doing, mentored by experts.</p>
    `
  }
}

export const BlogDetail = () => {
  const { postId } = useParams<{ postId: string }>()
  
  const post = postId ? blogPostDatabase[postId] : null

  if (!post) {
    return (
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold">Post Not Found</h1>
        <Link to="/blog" className="mt-8 inline-block text-[#3D5A80]">
          &larr; Back to all posts
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto max-w-3xl px-4">
      {/* Back button */}
      <Link 
        to="/blog" 
        className="group mb-8 inline-flex items-center text-sm font-medium text-[#3D5A80] hover:text-[#EE6C4D]"
      >
        <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
        Back to All Posts
      </Link>

      {/* Post Header */}
      <h1 className="text-4xl font-extrabold text-[#293241] sm:text-5xl">
        {post.title}
      </h1>
      <div className="mt-6 flex items-center space-x-4 text-neutral-500">
        <div className="flex items-center">
          <User className="mr-1.5 h-5 w-5" />
          <span>{post.author}</span>
        </div>
        <div className="flex items-center">
          <Calendar className="mr-1.5 h-5 w-5" />
          <span>{post.date}</span>
        </div>
      </div>
      
      {/* Post Image Placeholder */}
      <div className="my-10 flex h-80 w-full items-center justify-center rounded-lg bg-[#98C1D9] text-white">
        <span className="text-2xl">Blog Post Image</span>
      </div>

      {/* Post Content */}
      {/* 'prose' is a Tailwind plugin, but for now we'll just style it basic */}
      <div
        className="space-y-4 text-lg text-[#293241]"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </div>
  )
}
