import { Link } from 'react-router-dom'
import DoyenLogo from '../assets/Logo.png'

// export const Navbar = () => {
//   return (
//     // Main nav container, using our "doyen-blue"
//     <nav className="sticky top-0 z-50 w-full bg-[#3D5A80] shadow-md">
//       <div className="container mx-auto flex items-center justify-between px-4 py-3">
        
//         {/* Logo Section */}
//         <Link to="/" className="flex items-center space-x-2">
//           <img src={DoyenLogo} alt="Doyen Knowledge Labs Logo" className="h-10" />
//           <span className="text-xl font-bold text-white">
//             Doyen Knowledge Labs
//           </span>
//         </Link>

//         {/* Navigation Links */}
//         <div className="hidden items-center space-x-6 md:flex">
//           <Link 
//             to="/" 
//             className="text-white hover:text-[#98C1D9]"
//           >
//             Home
//           </Link>
//           <Link 
//             to="/departments" 
//             className="text-white hover:text-[#98C1D9]"
//           >
//             Departments
//           </Link>
//           <Link 
//             to="/projects" 
//             className="text-white hover:text-[#98C1D9]"
//           >
//             Projects
//           </Link>
//           <Link 
//             to="/internships" 
//             className="text-white hover:text-[#98C1D9]"
//           >
//             Internships
//           </Link>
//           <Link 
//             to="/blog" 
//             className="text-white hover:text-[#98C1D9]"
//           >
//             Blog
//           </Link>
//         </div>

//         {/* Contact Button */}
//         <div>
//           <Link 
//             to="/#contact" // This will link to the contact section on the homepage
//             className="rounded-md bg-[#EE6C4D] px-4 py-2 text-sm font-medium text-white shadow-sm transition-all hover:opacity-90"
//           >
//             Contact Us
//           </Link>
//         </div>

//         {/* We can add a mobile hamburger menu button here later */}

//       </div>
//     </nav>
//   )
// }

// We can add the mobile menu logic later
// import { useState } from 'react' 

// export const Navbar = () => {
//   // const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

//   return (
//     // Main nav container, using our "doyen-blue"
//     // This will be the "track" that holds the pills
//     <nav className="sticky top-0 z-50 w-full bg-[#3D5A80] p-4">
//       <div className="container mx-auto flex items-center justify-between">
        
//         {/* --- PILL 1: Logo & Name --- */}
//         <Link 
//           to="/" 
//           className="flex shrink-0 items-center space-x-3 rounded-full bg-[#E0FBFC] px-4 py-2 text-[#293241] shadow-md transition-all hover:shadow-lg"
//         >
//           <img src={DoyenLogo} alt="Doyen Knowledge Labs Logo" className="h-8 w-auto" />
//           <span className="hidden text-xl font-bold sm:block">
//             Doyen Knowledge Labs
//           </span>
//         </Link>

//         {/* --- PILL 2: Nav Links --- */}
//         {/* This pill is hidden on mobile, shown on medium+ screens */}
//         <div className="hidden items-center space-x-6 rounded-full bg-[#E0FBFC] px-6 py-3 text-[#293241] shadow-md md:flex">
//           <Link to="/" className="font-medium hover:text-[#3D5A80]">
//             Home
//           </Link>
//           <Link to="/departments" className="font-medium hover:text-[#3D5A80]">
//             Departments
//           </Link>
//           <Link to="/projects" className="font-medium hover:text-[#3D5A80]">
//             Projects
//           </Link>
//           <Link to="/internships" className="font-medium hover:text-[#3D5A80]">
//             Internships
//           </Link>
//           <Link to="/blog" className="font-medium hover:text-[#3D5A80]">
//             Blog
//           </Link>
//         </div>

//         {/* --- PILL 3: Contact Button --- */}
//         {/* This is hidden on mobile to make room for the hamburger menu */}
//         <Link 
//           to="/#contact" 
//           className="hidden rounded-full bg-[#EE6C4D] px-5 py-3 text-sm font-medium text-white shadow-md transition-all hover:opacity-90 hover:shadow-lg md:block"
//         >
//           Contact Us
//         </Link>

//         {/* --- Mobile Hamburger "Pill" --- */}
//         {/* We'll add the click logic for this next */}
//         <button 
//           className="rounded-full bg-[#E0FBFC] p-3 text-[#293241] shadow-md md:hidden"
//           // onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//         >
//           {/* SVG for hamburger icon */}
//           <svg 
//             className="h-6 w-6" 
//             fill="none" 
//             stroke="currentColor" 
//             viewBox="0 0 24 24" 
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path 
//               strokeLinecap="round" 
//               strokeLinejoin="round" 
//               strokeWidth={2} 
//               d="M4 6h16M4 12h16M4 18h16" 
//             />
//           </svg>
//         </button>

//       </div>

//       {/* --- Mobile Menu Dropdown (Hidden for now) --- */}
//       {/* <div className={`md:hidden ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
//         <div className="mx-2 mt-2 flex flex-col space-y-2 rounded-lg bg-white p-4 shadow-lg">
//           <Link to="/" className="block rounded-lg px-3 py-2 font-medium hover:bg-gray-100">Home</Link>
//           <Link to="/departments" className="block rounded-lg px-3 py-2 font-medium hover:bg-gray-100">Departments</Link>
//           <Link to="/projects" className="block rounded-lg px-3 py-2 font-medium hover:bg-gray-100">Projects</Link>
//           <Link to="/internships" className="block rounded-lg px-3 py-2 font-medium hover:bg-gray-100">Internships</Link>
//           <Link to="/blog" className="block rounded-lg px-3 py-2 font-medium hover:bg-gray-100">Blog</Link>
//           <Link to="/#contact" className="block rounded-lg bg-[#EE6C4D] px-3 py-2 text-center font-medium text-white">Contact Us</Link>
//         </div>
//       </div>
//       */}
//     </nav>
//   )
// }


// import { useState } from 'react' // We'll add this back for the mobile menu

export const Navbar = () => {
  // const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    // This is the sticky wrapper that centers the "super-pill"
    <header className="sticky top-0 z-50 w-full p-4">
      {/* --- DESKTOP "SUPER-PILL" NAV ---
        This is the main blue pill container.
        It's hidden on mobile (hidden) and shown on medium screens (md:flex).
        'w-auto mx-auto' centers it.
      */}
      <nav className="hidden w-auto items-center justify-between space-x-2 rounded-full bg-[#3D5A80] p-2 shadow-xl md:flex">
        
        {/* --- PILL 1: Logo & Name (Cyan) --- */}
        <Link 
          to="/" 
          className="flex shrink-0 items-center space-x-3 rounded-full bg-[#E0FBFC] px-4 py-2 text-[#293241] shadow-md transition-all hover:shadow-lg"
        >
          <img src={DoyenLogo} alt="Doyen Knowledge Labs Logo" className="h-8 w-auto" />
          <span className="text-xl font-bold">
            Doyen Knowledge Labs
          </span>
        </Link>

        {/* --- PILL 2: Nav Links (Cyan) --- */}
        <div className="flex items-center space-x-6 rounded-full bg-[#E0FBFC] px-6 py-3 text-[#293241] shadow-md">
          <Link to="/" className="font-medium hover:text-[#3D5A80]">Home</Link>
          <Link to="/departments" className="font-medium hover:text-[#3D5A80]">Departments</Link>
          <Link to="/projects" className="font-medium hover:text-[#3D5A80]">Projects</Link>
          <Link to="/internships" className="font-medium hover:text-[#3D5A80]">Internships</Link>
          <Link to="/blog" className="font-medium hover:text-[#3D5A80]">Blog</Link>
        </div>

        {/* --- PILL 3: Contact Button (Coral) --- */}
        <Link 
          to="/#contact" 
          className="rounded-full bg-[#EE6C4D] px-5 py-3 text-sm font-medium text-white shadow-md transition-all hover:opacity-90 hover:shadow-lg"
        >
          Contact Us
        </Link>
      </nav>

      {/* --- MOBILE PILL BAR ---
        This is a simpler layout just for mobile.
        It's shown on mobile (flex) and hidden on medium screens (md:hidden).
      */}
      <div className="flex w-full items-center justify-between md:hidden">
        {/* Mobile Logo Pill */}
        <Link 
          to="/" 
          className="flex items-center space-x-2 rounded-full bg-[#E0FBFC] px-3 py-2 text-[#293241] shadow-md"
        >
          <img src={DoyenLogo} alt="Doyen Knowledge Labs Logo" className="h-6 w-auto" />
          <span className="text-md font-bold">Doyen</span>
        </Link>

        {/* Mobile Hamburger Pill */}
        <button 
          className="rounded-full bg-[#E0FBFC] p-3 text-[#293241] shadow-md"
          // onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* --- Mobile Menu Dropdown (Still hidden) --- */}
      {/* <div className={`md:hidden ${isMobileMenuOpen ? 'block' : 'hidden'}`}>
        ...
      </div>
      */}
    </header>
  )
}