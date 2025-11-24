import React from 'react'
import projects from '../components/projectsData'
import CTA from '../components/CTA'

const Projects = () => {
  return (
    <>
    <div className='bg-white text-black min-h-screen'>
      <div className='main-container py-16 lg:py-28'>
        {/* Header Section */}
        <div className='mb-12 lg:mb-20'>
          <h2 className='text-6xl lg:text-[8vw] font-heading font-bold leading-[1] tracking-tight text-center mb-4'>
            Our Work
          </h2>
          <p className='text-lg lg:text-xl text-center max-w-2xl mx-auto text-gray-600'>
            A showcase of my selected projects—designed to inspire, engage, and deliver real results.
          </p>
        </div>

        {/* Projects Grid */}
        <div className='grid md:grid-cols-2 gap-8 lg:gap-12'>
          {projects.map(({ id, name, image, link }) => (
            <a
              key={id}
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="group overflow-hidden flex flex-col transition-transform duration-300 hover:scale-[1.02]"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-100">
                <img
                  src={image}
                  alt={name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300"></div>
              </div>

              {/* Project Name */}
              <div className="mt-6">
                <span className="uppercase leading-[1.4] text-xl lg:text-2xl font-heading font-semibold tracking-wide">
                  {name}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
    <CTA />
    </>
  )
}

export default Projects