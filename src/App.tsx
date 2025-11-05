import { Routes, Route } from 'react-router-dom'
import { Navbar } from './components/Navbar.tsx'
import { Footer } from './components/Footer.tsx'
import { Home } from './pages/Home.tsx'
import { Departments } from './pages/Departments.tsx'
import { Projects } from './pages/Projects.tsx'
import { Internships } from './pages/Internships.tsx'
import { Blog } from './pages/Blog.tsx'
import { ProjectDetail } from './pages/ProjectDetails.tsx'
import { BlogDetail } from './pages/BlogDetails.tsx'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="grow py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:projectId" element={<ProjectDetail />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:postId" element={<BlogDetail />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
