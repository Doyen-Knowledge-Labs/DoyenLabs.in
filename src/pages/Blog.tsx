import { Link } from 'react-router-dom'
import { ArrowRight, Calendar, User } from 'lucide-react'

// Placeholder for blog post data. 
// In a real app, this would come from a CMS or database.
const blogPosts = [
  {
    slug: 'why-we-chose-react',
    title: 'Why We Chose React and Vite for Our Company Website',
    author: 'Kavin (Founder)',
    date: 'November 4, 2025',
    excerpt: 'When starting Doyen Knowledge Labs, our tech stack was a critical decision. Here\'s a deep dive into why React, TypeScript, and Vite won us over...',
  },
  {
    slug: 'the-power-of-open-source-internships',
    title: 'The Power of Open-Source Internships',
    author: 'DKL Team',
    date: 'October 28, 2025',
    excerpt: 'Traditional internships often involve "busy work." We believe in the power of open-source contributions to build a portfolio that truly matters...',
  },
  // Add more posts here
]

// Reusable Blog Card
const BlogCard = ({ post }: { post: (typeof blogPosts)[0] }) => (
  <div className="flex flex-col rounded-lg border border-neutral-200 bg-white shadow-lg transition-all hover:shadow-xl">
    {/* Placeholder Image */}
    <div className="flex h-48 w-full items-center justify-center rounded-t-lg bg-[#98C1D9] text-white">
      Blog Post Image
    </div>
    <div className="flex flex-1 flex-col p-6">
      <div className="flex-1">
        <h3 className="text-2xl font-bold text-[#293241]">
          <Link to={`/blog/${post.slug}`} className="hover:text-[#3D5A80]">
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 text-base text-[#293241]">{post.excerpt}</p>
      </div>
      <div className="mt-6 flex items-center space-x-4 text-sm text-neutral-500">
        <div className="flex items-center">
          <User className="mr-1.5 h-4 w-4" />
          <span>{post.author}</span>
        </div>
        <div className="flex items-center">
          <Calendar className="mr-1.5 h-4 w-4" />
          <span>{post.date}</span>
        </div>
      </div>
      <div className="mt-6 border-t border-neutral-100 pt-4">
        <Link
          to={`/blog/${post.slug}`}
          className="group flex items-center justify-end text-sm font-medium text-[#3D5A80] hover:text-[#EE6C4D]"
        >
          Read Full Post
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  </div>
)

export const Blog = () => {
  return (
    <div className="flex flex-col space-y-16">
      {/* --- 1. Hero Section --- */}
      <section className="container mx-auto mt-12 px-4 text-center">
        <h1 className="text-4xl font-extrabold text-[#293241] sm:text-5xl md:text-6xl">
          From the
          <br />
          <span className="text-[#3D5A80]">Doyen Knowledge Labs.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-[#293241] md:text-xl">
          Tutorials, company news, and our insights on the world of
          open-source, education, and technology.
        </p>
      </section>

      {/* --- 2. Blog Grid --- */}
      <section className="container mx-auto px-4">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          {blogPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
          
          {/* Placeholder Card */}
          <div className="flex min-h-[400px] items-center justify-center rounded-lg border-2 border-dashed border-[#98C1D9]">
            <p className="text-lg text-[#98C1D9]">More Posts Coming Soon...</p>
          </div>
        </div>
      </section>
    </div>
  )
}
